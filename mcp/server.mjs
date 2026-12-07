#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import {
  LINKS,
  PACKAGE_VERSION,
  REDLINE_SKU_CATALOG,
  estimateLlmCost,
  evaluateRedlineQuote,
  listOfficialFreeCredits
} from "../lib/calc.mjs";
import { isCliSubcommand, runCli } from "../bin/tokenradar.mjs";

const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const DEFAULT_PROTOCOL_VERSION = "2025-03-26";

export const MCP_TOOLS = Object.freeze([
  {
    name: "estimate_llm_cost",
    description:
      "Estimate monthly LLM API costs across 12 official models (OpenAI, Anthropic, Google Gemini, DeepSeek, xAI, Groq, OpenRouter) and compute 80/20 hybrid routing savings.",
    inputSchema: {
      type: "object",
      properties: {
        monthly_input_m: {
          type: "number",
          description: "Monthly input volume in millions of tokens (default: 50).",
          default: 50,
          minimum: 0.01
        },
        monthly_output_m: {
          type: "number",
          description: "Monthly output volume in millions of tokens (default: 10).",
          default: 10,
          minimum: 0
        },
        cache_hit_pct: {
          type: "number",
          description: "Prompt cache hit rate as percent (0-90) or fraction (0-0.9), default: 40.",
          default: 40,
          minimum: 0,
          maximum: 90
        },
        compression_pct: {
          type: "number",
          description: "Deterministic context compression rate as percent (0-80) or fraction (0-0.8), default: 0.",
          default: 0,
          minimum: 0,
          maximum: 80
        },
        capability: {
          type: "string",
          enum: ["all", "coding", "reasoning", "long_context", "general", "tool_use"],
          description: "Optional model capability filter (default: all).",
          default: "all"
        },
        provider: {
          type: "string",
          description: "Optional provider filter (all, OpenAI, Anthropic, Google, DeepSeek, xAI, Groq, OpenRouter).",
          default: "all"
        },
        use_batch: {
          type: "boolean",
          description: "Apply official Batch API -50% discount where supported (default: false).",
          default: false
        }
      },
      additionalProperties: false
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  },
  {
    name: "check_ai_floor_redline",
    description:
      "Deterministic anti-scam / anti-black-card redline check for quoted AI subscription or API credit prices (e.g., rejects <$55 Ultra 20X Admin 6-Seat offers).",
    inputSchema: {
      type: "object",
      properties: {
        sku: {
          type: "string",
          description: `SKU key or alias (${Object.keys(REDLINE_SKU_CATALOG).join(", ")}; aliases: ultra20x, solo_25k, gemini, claude100, chatgpt, veo).`,
          default: "ultra_20x_admin_6seat"
        },
        quoted_usd: {
          type: "number",
          description: "Quoted USD price to evaluate against verified direct-source floor and anti-scam redline.",
          exclusiveMinimum: 0
        },
        lang: {
          type: "string",
          enum: ["en", "zh"],
          description: "Output language for verdict message (default: en).",
          default: "en"
        }
      },
      required: ["quoted_usd"],
      additionalProperties: false
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  },
  {
    name: "list_official_free_credits",
    description:
      "List 5 verified official white-hat LLM API free-credit/off-peak programs plus 2026-12-07 verified public inference anchors (OpenRouter 464, Venice x402/USDC, Chutes TEE) with estimated monthly savings.",
    inputSchema: {
      type: "object",
      properties: {
        monthly_input_m: {
          type: "number",
          description: "Monthly input volume in millions of tokens (default: 50).",
          default: 50,
          minimum: 0.01
        },
        monthly_output_m: {
          type: "number",
          description: "Monthly output volume in millions of tokens (default: 10).",
          default: 10,
          minimum: 0
        },
        cache_hit_pct: {
          type: "number",
          description: "Prompt cache hit rate as percent (0-90) or fraction (0-0.9), default: 40.",
          default: 40,
          minimum: 0,
          maximum: 90
        }
      },
      additionalProperties: false
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  }
]);

function executeTool(name, args = {}) {
  const safeArgs = args && typeof args === "object" && !Array.isArray(args) ? args : {};

  if (name === "estimate_llm_cost") {
    const result = estimateLlmCost({
      monthlyInputM: safeArgs.monthly_input_m ?? 50,
      monthlyOutputM: safeArgs.monthly_output_m ?? 10,
      cacheHitPct: safeArgs.cache_hit_pct ?? 40,
      compressionPct: safeArgs.compression_pct ?? 0,
      capability: safeArgs.capability ?? "all",
      provider: safeArgs.provider ?? "all",
      useBatch: Boolean(safeArgs.use_batch)
    });
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
      isError: false
    };
  }

  if (name === "check_ai_floor_redline") {
    const result = evaluateRedlineQuote({
      sku: safeArgs.sku ?? "ultra_20x_admin_6seat",
      quotedUsd: safeArgs.quoted_usd,
      lang: safeArgs.lang ?? "en"
    });
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
      isError: !result.ok
    };
  }

  if (name === "list_official_free_credits") {
    const result = listOfficialFreeCredits({
      monthlyInputM: safeArgs.monthly_input_m ?? 50,
      monthlyOutputM: safeArgs.monthly_output_m ?? 10,
      cacheHitPct: safeArgs.cache_hit_pct ?? 40
    });
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
      isError: false
    };
  }

  return null;
}

export function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return {
      jsonrpc: "2.0",
      id: msg && Object.prototype.hasOwnProperty.call(msg, "id") ? msg.id : null,
      error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" }
    };
  }

  const hasId = Object.prototype.hasOwnProperty.call(msg, "id") && msg.id !== undefined;
  const { id, method, params } = msg;

  // Notifications have no id and expect no response.
  if (!hasId) {
    return null;
  }

  if (method === "initialize") {
    const requestedVersion = params && typeof params.protocolVersion === "string" ? params.protocolVersion : "";
    const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
      ? requestedVersion
      : DEFAULT_PROTOCOL_VERSION;
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false }
        },
        serverInfo: {
          name: "tokenradar-mcp",
          version: PACKAGE_VERSION
        },
        instructions: `Pure local zero-key LLM cost estimator, 80/20 hybrid router, white-hat free-credits & public inference anchors index, and anti-scam redline checker. Interactive web UI: ${LINKS.web_calculator} | Live paid x402 API ($0.01 Base USDC/call): ${LINKS.x402_api} | 0-SIM BEP20 checkout: ${LINKS.bep20_checkout} | TON Omniston AI Swap Guard: ${LINKS.ton_omniston_guard}`
      }
    };
  }

  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        tools: MCP_TOOLS
      }
    };
  }

  if (method === "tools/call") {
    const toolName = params && typeof params.name === "string" ? params.name : "";
    if (!toolName) {
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32602, message: "Missing required params.name" }
      };
    }
    try {
      const output = executeTool(toolName, params.arguments);
      if (!output) {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Unknown tool: ${toolName}` }
        };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: output
      };
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : "Internal tool execution error"
        }
      };
    }
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${method}` }
  };
}

export function startStdioServer(input = process.stdin, output = process.stdout) {
  const rl = createInterface({ input, crlfDelay: Infinity });
  rl.on("line", (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      output.write(
        `${JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" }
        })}\n`
      );
      return;
    }

    const response = handleJsonRpcMessage(parsed);
    if (response !== null) {
      output.write(`${JSON.stringify(response)}\n`);
    }
  });
  return rl;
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
  const args = process.argv.slice(2);
  if (args.length > 0 && isCliSubcommand(args[0])) {
    process.exitCode = runCli(args);
  } else {
    startStdioServer();
  }
}
