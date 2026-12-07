#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  LINKS,
  PACKAGE_VERSION,
  REDLINE_SKU_CATALOG,
  SNAPSHOT_DATE,
  estimateLlmCost,
  evaluateRedlineQuote,
  listOfficialFreeCredits
} from "../lib/calc.mjs";

const CLI_SUBCOMMANDS = new Set(["calc", "redline", "free-credits", "help", "--help", "-h", "--version", "-v"]);

export function isCliSubcommand(arg) {
  return CLI_SUBCOMMANDS.has(String(arg || "").trim());
}

function parseFlags(args) {
  const flags = {};
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const token = args[i];
    if (token === "--") {
      positional.push(...args.slice(i + 1));
      break;
    }
    if (token.startsWith("--")) {
      const eqIdx = token.indexOf("=");
      if (eqIdx !== -1) {
        flags[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = args[i + 1];
        if (key === "json" || key === "batch" || key === "help" || key === "version") {
          if (next && (next === "true" || next === "false")) {
            flags[key] = next === "true";
            i++;
          } else {
            flags[key] = true;
          }
        } else if (next !== undefined && !next.startsWith("--")) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else if (token === "-h") {
      flags.help = true;
    } else if (token === "-v") {
      flags.version = true;
    } else {
      positional.push(token);
    }
  }
  return { flags, positional };
}

function padRight(str, width) {
  const s = String(str);
  return s.length >= width ? s : s + " ".repeat(width - s.length);
}

function padLeft(str, width) {
  const s = String(str);
  return s.length >= width ? s : " ".repeat(width - s.length) + s;
}

function formatHelp() {
  return [
    `TokenRadar v${PACKAGE_VERSION} (Snapshot ${SNAPSHOT_DATE}) — Zero-Dependency LLM API Cost & Redline CLI`,
    "",
    "Usage:",
    "  tokenradar calc [--in 50] [--out 10] [--cache 0.4] [--comp 0] [--cap all] [--provider all] [--batch] [--json]",
    "  tokenradar redline --sku ultra20x --price 42 [--lang en|zh] [--json]",
    "  tokenradar free-credits [--in 50] [--out 10] [--cache 0.4] [--json]",
    "  tokenradar-mcp                         Start JSON-RPC 2.0 MCP server on stdio",
    "",
    "Redline SKUs:",
    `  ${Object.keys(REDLINE_SKU_CATALOG).join(", ")} (aliases: ultra20x, solo_25k, gemini, claude100, chatgpt, veo)`,
    "",
    "Live Web & Paid API:",
    `  Web Calculator : ${LINKS.web_calculator}`,
    `  Live x402 API  : ${LINKS.x402_api} (${LINKS.x402_price})`,
    `  Live x402 MCP  : ${LINKS.x402_mcp}`,
    `  BEP20 Checkout : ${LINKS.bep20_checkout}`,
    `  TON Swap Guard : ${LINKS.ton_omniston_guard}`
  ].join("\n");
}

function formatCalcText(result) {
  const w = result.workload;
  const h = result.hybrid_80_20;
  const lines = [
    `TokenRadar v${PACKAGE_VERSION} — Official LLM API Cost Estimate (Snapshot ${result.snapshot_date})`,
    `Workload: ${w.monthly_input_m}M in / ${w.monthly_output_m}M out · cache=${w.cache_hit_pct}% · comp=${w.compression_pct}% · cap=${w.capability} · batch=${w.use_batch ? "on" : "off"}`,
    "",
    `${padRight("Model", 38)} ${padRight("Tier", 9)} ${padLeft("In/Out($/1M)", 13)} ${padLeft("Est./mo", 10)} ${padLeft("Saved", 8)}`,
    "-".repeat(82)
  ];

  for (const m of result.models) {
    const label = m.model_name.toLowerCase().startsWith(m.provider.toLowerCase())
      ? m.model_name
      : `${m.provider} ${m.model_name}`;
    const rate = `${m.input_per_1m.toFixed(2)}/${m.output_per_1m.toFixed(2)}`;
    lines.push(
      `${padRight(label.slice(0, 37), 38)} ${padRight(m.tier, 9)} ${padLeft(rate, 13)} ${padLeft(`$${m.optimized_monthly_usd.toFixed(2)}`, 10)} ${padLeft(`-${m.savings_pct.toFixed(1)}%`, 8)}`
    );
  }

  lines.push(
    "",
    `80/20 Hybrid Router: 80% ${h.routine_model} + 20% ${h.frontier_model}`,
    `  Pure Frontier (${h.frontier_model}): $${h.pure_frontier_monthly_usd.toFixed(2)}/mo`,
    `  80/20 Hybrid : $${h.hybrid_monthly_usd.toFixed(2)}/mo  -> Save $${h.monthly_savings_usd.toFixed(2)}/mo ($${h.annual_savings_usd.toFixed(2)}/yr, -${h.savings_pct.toFixed(1)}%)`,
    "",
    `Interactive Calculator : ${result.links.calculator_url}`,
    `Paid x402 API ($0.01)  : ${result.links.x402_api_url}`,
    `0-SIM BEP20 Audit Pack : ${result.links.bep20_checkout_url}`,
    `TON Omniston AI Guard  : ${result.links.ton_omniston_guard_url}`
  );
  return lines.join("\n");
}

function formatRedlineText(result) {
  return [
    `TokenRadar v${PACKAGE_VERSION} — Anti-Scam / Anti-Black-Card Redline Check (${result.snapshot_date})`,
    `SKU          : ${result.label} (${result.sku})`,
    `Quoted Price : $${result.quoted_usd} ${result.unit}`,
    `Redline Floor: <$${result.redline_usd} (Verified band: $${result.verified_low_usd}-$${result.verified_high_usd} ${result.unit})`,
    `Verdict      : [${result.verdict}] ${result.headline}`,
    `Detail       : ${result.detail}`,
    `Compliance   : ${result.compliance_note}`,
    "",
    `Web Redline Checker    : ${result.links.redline_checker_url}`,
    `Paid x402 API ($0.01)  : ${result.links.x402_api_url}`,
    `0-SIM BEP20 Audit Pack : ${result.links.bep20_checkout_url}`,
    `Custom Audit Issue     : ${result.links.custom_audit_issue_url}`
  ].join("\n");
}

function formatFreeCreditsText(result) {
  const w = result.workload;
  const lines = [
    `TokenRadar v${PACKAGE_VERSION} — 5 Official White-Hat Free Credits & Off-Peak Programs (${result.snapshot_date})`,
    `Reference Workload: ${w.monthly_input_m}M in / ${w.monthly_output_m}M out · cache=${w.cache_hit_pct}%`,
    ""
  ];
  for (let i = 0; i < result.programs.length; i++) {
    const p = result.programs[i];
    lines.push(
      `${i + 1}. ${p.program_name} [${p.provider}]`,
      `   Est. Impact : $${p.base_monthly_usd.toFixed(2)} -> $${p.effective_monthly_usd.toFixed(2)}/mo (Save $${p.estimated_monthly_savings_usd.toFixed(2)}/mo)`,
      `   Requirements: ${p.requirements}`,
      `   Official Doc: ${p.official_docs_url}`
    );
  }
  if (Array.isArray(result.public_inference_anchors) && result.public_inference_anchors.length > 0) {
    lines.push("", "Verified Public Inference & x402/TEE Anchors:");
    for (const a of result.public_inference_anchors) {
      lines.push(`- ${a.anchor_name} [${a.source_type}] -> ${a.highlight_rates_per_1m} (${a.official_docs_url})`);
    }
  }
  lines.push(
    "",
    `Interactive Calculator : ${result.links.calculator_url}`,
    `Paid x402 API ($0.01)  : ${result.links.x402_api_url}`,
    `0-SIM BEP20 Audit Pack : ${result.links.bep20_checkout_url}`,
    `TON Omniston AI Guard  : ${result.links.ton_omniston_guard_url}`
  );
  return lines.join("\n");
}

export function runCli(argv = process.argv.slice(2), io = { stdout: process.stdout, stderr: process.stderr }) {
  const [cmdRaw, ...rest] = argv;
  const cmd = String(cmdRaw || "help").trim();

  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    io.stdout.write(`${formatHelp()}\n`);
    return 0;
  }
  if (cmd === "--version" || cmd === "-v") {
    io.stdout.write(`${PACKAGE_VERSION}\n`);
    return 0;
  }

  const { flags } = parseFlags(rest);
  if (flags.help) {
    io.stdout.write(`${formatHelp()}\n`);
    return 0;
  }

  const asJson = Boolean(flags.json);

  if (cmd === "calc") {
    const result = estimateLlmCost({
      monthlyInputM: flags.in ?? flags.input ?? 50,
      monthlyOutputM: flags.out ?? flags.output ?? 10,
      cacheHitPct: flags.cache ?? 40,
      compressionPct: flags.comp ?? flags.compression ?? 0,
      capability: flags.cap ?? flags.capability ?? "all",
      provider: flags.provider ?? "all",
      useBatch: Boolean(flags.batch)
    });
    io.stdout.write(asJson ? `${JSON.stringify(result, null, 2)}\n` : `${formatCalcText(result)}\n`);
    return 0;
  }

  if (cmd === "redline") {
    const sku = flags.sku ?? "ultra_20x_admin_6seat";
    const price = flags.price ?? flags.usd;
    const lang = flags.lang ?? "en";
    const result = evaluateRedlineQuote({ sku, quotedUsd: price, lang });
    if (!result.ok) {
      if (asJson) {
        io.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
      } else {
        io.stderr.write(`Error: ${result.error}\n`);
      }
      return 1;
    }
    io.stdout.write(asJson ? `${JSON.stringify(result, null, 2)}\n` : `${formatRedlineText(result)}\n`);
    return 0;
  }

  if (cmd === "free-credits") {
    const result = listOfficialFreeCredits({
      monthlyInputM: flags.in ?? flags.input ?? 50,
      monthlyOutputM: flags.out ?? flags.output ?? 10,
      cacheHitPct: flags.cache ?? 40
    });
    io.stdout.write(asJson ? `${JSON.stringify(result, null, 2)}\n` : `${formatFreeCreditsText(result)}\n`);
    return 0;
  }

  io.stderr.write(`Unknown command: ${cmd}\nRun "tokenradar --help" for usage.\n`);
  return 1;
}

function isDirectRun() {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]);
  } catch {
    return fileURLToPath(import.meta.url) === process.argv[1];
  }
}

if (isDirectRun()) {
  process.exitCode = runCli(process.argv.slice(2));
}
