import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  FREE_CREDITS_PROGRAMS,
  LINKS,
  OFFICIAL_MODELS,
  PACKAGE_VERSION,
  PUBLIC_INFERENCE_ANCHORS,
  estimateLlmCost,
  evaluateRedlineQuote,
  listOfficialFreeCredits
} from "../lib/calc.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const CLI_PATH = resolve(ROOT, "bin/tokenradar.mjs");
const MCP_PATH = resolve(ROOT, "mcp/server.mjs");

function runNode(scriptPath, args = []) {
  try {
    const stdout = execFileSync(process.execPath, [scriptPath, ...args], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"]
    });
    return { status: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      status: err.status ?? 1,
      stdout: String(err.stdout || ""),
      stderr: String(err.stderr || "")
    };
  }
}

function sendMcpSession(messages) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [MCP_PATH], {
      cwd: ROOT,
      stdio: ["pipe", "pipe", "pipe"]
    });

    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", rejectPromise);
    child.on("close", (code) => {
      const lines = stdout
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      const responses = lines.map((line) => JSON.parse(line));
      resolvePromise({ code, responses, stderr });
    });

    for (const msg of messages) {
      const serialized = typeof msg === "string" ? msg : JSON.stringify(msg);
      child.stdin.write(`${serialized}\n`);
    }
    child.stdin.end();
  });
}

test("node --check passes on all ESM CLI, MCP, library, and test files", () => {
  const files = [
    "lib/calc.mjs",
    "bin/tokenradar.mjs",
    "mcp/server.mjs",
    "tests/mcp-cli.test.mjs"
  ];
  for (const rel of files) {
    const abs = resolve(ROOT, rel);
    assert.equal(existsSync(abs), true, `Missing expected file: ${rel}`);
    execFileSync(process.execPath, ["--check", abs], { stdio: "pipe" });
  }
});

test("package.json and server.json match MCP Registry constraints with zero external dependencies", () => {
  const pkg = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8"));
  const srv = JSON.parse(readFileSync(resolve(ROOT, "server.json"), "utf8"));

  assert.equal(pkg.name, "tokenradar-mcp");
  assert.equal(pkg.type, "module");
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
  assert.equal(pkg.bin.tokenradar, "./bin/tokenradar.mjs");
  assert.equal(pkg.bin["tokenradar-mcp"], "./mcp/server.mjs");

  assert.equal(srv.name, pkg.mcpName);
  assert.equal(srv.version, pkg.version);
  assert.ok(srv.description.length > 0 && srv.description.length <= 100, `server.json description must be <=100 chars, got ${srv.description.length}`);
  assert.equal(srv.packages[0].registryType, "mcpb");
  assert.equal(
    srv.packages[0].identifier,
    `https://github.com/xgbtxy/tokenradar/releases/download/v${pkg.version}/tokenradar-mcp.mcpb`
  );
  assert.match(srv.packages[0].fileSha256, /^[0-9a-f]{64}$/);
  assert.equal(srv.packages[0].transport.type, "stdio");
});

test("zero hardcoded 0x wallet addresses or t.me links in CLI/MCP package files", () => {
  const files = [
    "package.json",
    "server.json",
    "lib/calc.mjs",
    "bin/tokenradar.mjs",
    "mcp/server.mjs",
    "tests/mcp-cli.test.mjs"
  ];
  for (const rel of files) {
    const content = readFileSync(resolve(ROOT, rel), "utf8");
    assert.equal(/t\.me\//i.test(content), false, `Forbidden t.me link in ${rel}`);
    const ethMatches = content.match(/\b0x[0-9a-fA-F]{40}\b/g) || [];
    assert.equal(ethMatches.length, 0, `Forbidden 0x address in ${rel}: ${ethMatches.join(", ")}`);
    const tonMatches = content.match(/\b(?:EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}\b/g) || [];
    assert.equal(tonMatches.length, 0, `Forbidden TON wallet in ${rel}: ${tonMatches.join(", ")}`);
  }
});

test("calc library matches 12 official models, fraction/percent cache normalization, and 80/20 hybrid routing math", () => {
  assert.equal(OFFICIAL_MODELS.length, 12);
  assert.equal(FREE_CREDITS_PROGRAMS.length, 5);
  assert.equal(PUBLIC_INFERENCE_ANCHORS.length, 3);
  assert.equal(PACKAGE_VERSION, "2.1.3");

  const fracRes = estimateLlmCost({ monthlyInputM: 50, monthlyOutputM: 10, cacheHitPct: 0.4 });
  const pctRes = estimateLlmCost({ monthlyInputM: 50, monthlyOutputM: 10, cacheHitPct: 40 });
  assert.deepEqual(fracRes, pctRes);

  assert.equal(fracRes.models.length, 12);
  assert.equal(fracRes.workload.cache_hit_pct, 40);
  // GPT-4.1 Nano: base = 50*0.1 + 10*0.4 = 9.0; cached 40% = (30*0.1 + 20*0.025) + 4 = 7.5
  const nano = fracRes.models.find((m) => m.id === "openai/gpt-4.1-nano");
  assert.ok(nano);
  assert.equal(nano.base_monthly_usd, 9);
  assert.equal(nano.optimized_monthly_usd, 7.5);
  assert.equal(fracRes.cheapest_model.id, "openai/gpt-4.1-nano");

  // 80/20 hybrid saves substantially vs pure frontier (Claude Sonnet 4 = 50*3 + 10*15 = $300/mo)
  assert.equal(fracRes.hybrid_80_20.frontier_model, "anthropic/claude-sonnet-4");
  assert.equal(fracRes.hybrid_80_20.pure_frontier_monthly_usd, 300);
  assert.ok(fracRes.hybrid_80_20.savings_pct > 70);
  assert.ok(fracRes.links.calculator_url.startsWith(LINKS.web_calculator));
  assert.equal(fracRes.links.instant_audit_checkout_url, `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack`);
  assert.equal(fracRes.links.x402_api_url, LINKS.x402_api);

  const groqRes = estimateLlmCost({ monthlyInputM: 20, monthlyOutputM: 5, provider: "Groq" });
  assert.equal(groqRes.models.length, 1);
  assert.equal(groqRes.models[0].provider, "Groq");
  assert.match(groqRes.links.calculator_url, /provider=Groq/);
});

test("CLI calc, redline, free-credits, and MCP-bin CLI delegation work end-to-end", () => {
  const calcText = runNode(CLI_PATH, ["calc", "--in", "50", "--out", "10", "--cache", "0.4"]);
  assert.equal(calcText.status, 0);
  assert.match(calcText.stdout, /80\/20 Hybrid Router/);
  assert.match(calcText.stdout, /https:\/\/xgbtxy\.github\.io\/tokenradar\//);
  assert.match(calcText.stdout, /cf-x402-mcp\.yan8925298\.workers\.dev\/api\/llm-cost-router/);
  assert.match(calcText.stdout, /https:\/\/xgbtxy\.github\.io\/tip\.html/);

  const calcJson = runNode(CLI_PATH, ["calc", "--in", "50", "--out", "10", "--cache", "0.4", "--json"]);
  assert.equal(calcJson.status, 0);
  const parsedCalc = JSON.parse(calcJson.stdout);
  assert.equal(parsedCalc.models.length, 12);
  assert.equal(parsedCalc.workload.cache_hit_pct, 40);

  // npx github:xgbtxy/tokenradar calc ... invokes mcp/server.mjs; verify CLI delegation works cleanly
  const delegatedCalc = runNode(MCP_PATH, ["calc", "--in", "50", "--out", "10", "--cache", "0.4", "--json"]);
  assert.equal(delegatedCalc.status, 0);
  assert.deepEqual(JSON.parse(delegatedCalc.stdout), parsedCalc);

  // Redline reject (<$55 for Ultra 20X Admin)
  const redlineReject = runNode(CLI_PATH, ["redline", "--sku", "ultra20x", "--price", "42", "--json"]);
  assert.equal(redlineReject.status, 0);
  const parsedReject = JSON.parse(redlineReject.stdout);
  assert.equal(parsedReject.ok, true);
  assert.equal(parsedReject.sku, "ultra_20x_admin_6seat");
  assert.equal(parsedReject.verdict, "REDLINE_REJECT");
  assert.equal(parsedReject.level, "reject");
  assert.match(parsedReject.links.redline_checker_url, /tab=benchmark&sku=ultra_20x_admin_6seat&price=42/);
  assert.equal(parsedReject.links.instant_audit_checkout_url, `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack`);
  assert.equal(parsedReject.links.weekly_radar_checkout_url, `${LINKS.web_calculator}?tab=checkout&tier=weekly_floor_radar`);

  // Verified band
  const verified = evaluateRedlineQuote({ sku: "ultra20x", quotedUsd: 67 });
  assert.equal(verified.verdict, "VERIFIED_BAND");
  const caution = evaluateRedlineQuote({ sku: "ultra20x", quotedUsd: 60 });
  assert.equal(caution.verdict, "CAUTION_BELOW_FLOOR");
  const high = evaluateRedlineQuote({ sku: "ultra20x", quotedUsd: 90 });
  assert.equal(high.verdict, "ABOVE_VERIFIED_FLOOR");

  // Invalid redline fails cleanly
  const badRedline = runNode(CLI_PATH, ["redline", "--sku", "nonexistent_sku", "--price", "50"]);
  assert.equal(badRedline.status, 1);

  // Free credits
  const fcRes = runNode(CLI_PATH, ["free-credits", "--json"]);
  assert.equal(fcRes.status, 0);
  const parsedFc = JSON.parse(fcRes.stdout);
  assert.equal(parsedFc.program_count, 5);
  assert.equal(parsedFc.programs.length, 5);
  assert.deepEqual(parsedFc, listOfficialFreeCredits());
});

test("MCP stdio JSON-RPC 2.0 handshake, tools/list, tools/call, and error handling work end-to-end", async () => {
  const { code, responses, stderr } = await sendMcpSession([
    {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "test-client", version: "1.0.0" }
      }
    },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "ping" },
    { jsonrpc: "2.0", id: 3, method: "tools/list" },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "estimate_llm_cost",
        arguments: { monthly_input_m: 50, monthly_output_m: 10, cache_hit_pct: 40, capability: "coding" }
      }
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: {
        name: "check_ai_floor_redline",
        arguments: { sku: "ultra20x", quoted_usd: 42 }
      }
    },
    {
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: {
        name: "list_official_free_credits",
        arguments: { monthly_input_m: 50, monthly_output_m: 10, cache_hit_pct: 40 }
      }
    },
    {
      jsonrpc: "2.0",
      id: 7,
      method: "tools/call",
      params: { name: "unknown_tool", arguments: {} }
    },
    "{not valid json"
  ]);

  assert.equal(code, 0, `Unexpected non-zero exit code. stderr=${stderr}`);
  assert.equal(stderr, "");
  // Notification produces no response -> 8 responses total
  assert.equal(responses.length, 8);

  const [initRes, pingRes, listRes, costRes, redlineRes, creditsRes, unknownToolRes, parseErrRes] = responses;

  assert.equal(initRes.id, 1);
  assert.equal(initRes.result.protocolVersion, "2025-03-26");
  assert.equal(initRes.result.serverInfo.name, "tokenradar-mcp");
  assert.equal(initRes.result.serverInfo.version, "2.1.3");

  assert.equal(pingRes.id, 2);
  assert.deepEqual(pingRes.result, {});

  assert.equal(listRes.id, 3);
  const toolNames = listRes.result.tools.map((t) => t.name);
  assert.deepEqual(toolNames, [
    "estimate_llm_cost",
    "check_ai_floor_redline",
    "list_official_free_credits"
  ]);
  for (const tool of listRes.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.inputSchema.type, "object");
  }

  assert.equal(costRes.id, 4);
  assert.equal(costRes.result.isError, false);
  const costPayload = JSON.parse(costRes.result.content[0].text);
  assert.equal(costPayload.workload.capability, "coding");
  assert.ok(costPayload.hybrid_80_20.savings_pct > 70);
  assert.equal(costPayload.links.x402_api_url, LINKS.x402_api);

  assert.equal(redlineRes.id, 5);
  assert.equal(redlineRes.result.isError, false);
  const redlinePayload = JSON.parse(redlineRes.result.content[0].text);
  assert.equal(redlinePayload.verdict, "REDLINE_REJECT");
  assert.equal(redlinePayload.redline_usd, 55);

  assert.equal(creditsRes.id, 6);
  assert.equal(creditsRes.result.isError, false);
  const creditsPayload = JSON.parse(creditsRes.result.content[0].text);
  assert.equal(creditsPayload.program_count, 5);

  assert.equal(unknownToolRes.id, 7);
  assert.equal(unknownToolRes.error.code, -32601);

  assert.equal(parseErrRes.id, null);
  assert.equal(parseErrRes.error.code, -32700);
});

test("static index.html and tokenradar_public_index.json stay synced at v2.1.3 with 7-RPC BEP20, TON URI builder, Omniston Guard & 2026-12-07 anchors", () => {
  const html = readFileSync(resolve(ROOT, "index.html"), "utf8");
  const idx = JSON.parse(readFileSync(resolve(ROOT, "tokenradar_public_index.json"), "utf8"));

  assert.equal(idx.schema_version, "2.1");
  assert.equal(idx.snapshot_date, "2026-12-07");
  assert.equal(idx.models.length, OFFICIAL_MODELS.length);
  assert.equal(idx.public_inference_anchors.length, 3);
  assert.equal(idx.market_benchmark.x402_sample_method, "POST");
  assert.equal(idx.market_benchmark.official_mcp_registry_id, "io.github.xgbtxy/tokenradar");
  assert.equal(idx.market_benchmark.ton_omniston_guard_url, "https://xgbtxy.github.io/ton-omniston-ai-guard/");
  assert.equal(idx.market_benchmark.bep20_checkout_url, "https://xgbtxy.github.io/tip.html");

  for (const anchor of idx.public_inference_anchors) {
    assert.ok(anchor.source_type && anchor.source_type.length > 0, `Missing source_type on ${anchor.id}`);
    assert.equal(anchor.verified_date, "2026-12-07");
    assert.ok(html.includes(anchor.source_type), `index.html missing anchor source_type: ${anchor.source_type}`);
  }

  assert.match(html, /"softwareVersion":\s*"2\.1\.3"/);
  for (const rpc of [
    "https://bsc-dataseed.binance.org",
    "https://bsc-rpc.publicnode.com",
    "https://bsc-dataseed2.defibit.io",
    "https://bsc-dataseed4.defibit.io",
    "https://bsc-dataseed2.ninicoin.io",
    "https://bsc-dataseed1.defibit.io",
    "https://bsc-dataseed1.ninicoin.io"
  ]) {
    assert.ok(html.includes(rpc), `index.html missing BSC RPC endpoint: ${rpc}`);
  }
  assert.ok(html.includes("raceBscRpcWave"), "index.html missing hedged multi-RPC wave failover");
  assert.ok(html.includes("scheduleBscAutoRetry"), "index.html missing countdown auto-retry");
  assert.ok(html.includes("btnReuseLastTx"), "index.html missing 1-click TxHash reuse button");
  assert.ok(html.includes("buildTonTransferLinks"), "index.html missing TON ton://transfer URI builder");
  assert.ok(html.includes("https://xgbtxy.github.io/ton-omniston-ai-guard/"), "index.html missing TON Omniston AI Guard link");
  assert.ok(html.includes("https://github.com/xgbtxy/tokenradar/issues/new?template=custom-audit-request.md"), "index.html missing GitHub Issue template link");
  assert.ok(html.includes("tonCrc16Ccitt"), "index.html missing TEP-2 CRC16-CCITT TON address validator");
  assert.ok(html.includes("sanitizeAllowedAnchorUrl"), "index.html missing strict hostname allowlist for anchor URLs");
  assert.equal(/\b(?:EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}\b/.test(html), false, "index.html must not contain hardcoded TON wallet addresses");
  assert.equal(
    html.includes('href="https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router?sample=true"'),
    false,
    "index.html must not contain a GET <a> link to POST-only ?sample=true endpoint"
  );
});
