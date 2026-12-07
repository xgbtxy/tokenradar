# TokenRadar — Free LLM API Cost Calculator, 80/20 Hybrid Router & White-Hat Credits Index

[![CI & GitHub Pages](https://github.com/xgbtxy/tokenradar/actions/workflows/ci-pages.yml/badge.svg)](https://github.com/xgbtxy/tokenradar/actions/workflows/ci-pages.yml)
[![Live Web Calculator](https://img.shields.io/badge/Live_Calculator-xgbtxy.github.io%2Ftokenradar-22c55e)](https://xgbtxy.github.io/tokenradar/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![tokenradar MCP server](https://glama.ai/mcp/servers/xgbtxy/tokenradar/badges/score.svg)](https://glama.ai/mcp/servers/xgbtxy/tokenradar)

**Live Zero-Login Web Calculator (EN / 中文):** **https://xgbtxy.github.io/tokenradar/**  
**Official MCP Registry (`io.github.xgbtxy/tokenradar`):** `npx -y github:xgbtxy/tokenradar`  
**Machine-Readable JSON Pricing Index:** **https://xgbtxy.github.io/tokenradar/tokenradar_public_index.json**  
**LLM Agent Discovery (`llms.txt`):** **https://xgbtxy.github.io/tokenradar/llms.txt**  
**Zero-Install Local CLI & stdio MCP (Node 20+, 0 deps):** `npx -y github:xgbtxy/tokenradar calc --in 50 --out 10 --cache 0.4`

TokenRadar is a permanent, zero-dependency static web calculator, **Node 20 ESM CLI + stdio MCP server**, and machine-readable JSON index for **official public LLM API pricing**, **80/20 hybrid model routing**, **verified official white-hat free-credit / off-peak programs**, and **deterministic anti-scam redline checks**.

---

## Zero-Install CLI & Local stdio MCP Server (Node 20+, 0 Dependencies)

Run TokenRadar directly from your terminal or connect it to **Claude Desktop**, **Cursor**, or **Windsurf** with zero API keys and zero external npm dependencies:

```bash
# 1. Estimate monthly LLM API spend + 80/20 hybrid router savings (supports --json)
npx -y github:xgbtxy/tokenradar calc --in 50 --out 10 --cache 0.4

# 2. Deterministic anti-scam / anti-black-card redline check (e.g. rejects <$55 Ultra 20X Admin)
npx -y github:xgbtxy/tokenradar redline --sku ultra20x --price 42

# 3. List 5 verified official white-hat free-credit & off-peak programs
npx -y github:xgbtxy/tokenradar free-credits --in 50 --out 10 --cache 0.4
```

### Connect to Claude Desktop, Cursor, or Windsurf (Local stdio MCP — Free, Zero Keys)

Add this snippet to `claude_desktop_config.json`, `.cursor/mcp.json`, or Windsurf `mcp_config.json` to expose 3 read-only local MCP tools (`estimate_llm_cost`, `check_ai_floor_redline`, `list_official_free_credits`):

```json
{
  "mcpServers": {
    "tokenradar-local": {
      "command": "npx",
      "args": ["-y", "github:xgbtxy/tokenradar"]
    }
  }
}
```

Need hosted machine-to-machine routing, TON pre-swap safety checks, or deep audit delivery? Use the live **$0.01 Base USDC x402 API/MCP** below, unlock the **0-SIM BEP20 Audit Pack** in 3 seconds at **[xgbtxy.github.io/tip.html](https://xgbtxy.github.io/tip.html)**, preview a zero-hardcoded-wallet **`ton://transfer` intent** paired with **[TON Omniston AI Guard](https://xgbtxy.github.io/ton-omniston-ai-guard/)**, or submit a **[0-SIM BEP20 / TON GitHub Issue Order](https://github.com/xgbtxy/tokenradar/issues/new?template=custom-audit-request.md)**.

---

## Key Capabilities

### 1. Permanent Free Official LLM API Cost Calculator, 2026-12-07 Public Anchors & Shareable URL State
- Indexes normalized official public documentation pricing (`source_type: "official_public_docs"`, `2026-12-07` snapshot) across **12 models** from **OpenAI (`gpt-4.1` / `mini` / `nano`), Anthropic (`claude-sonnet-4` / `haiku-3.5`), Google (`gemini-2.5-pro` / `flash`), DeepSeek (`deepseek-chat` / `reasoner`), xAI (`grok-3-mini`), Groq (`llama-3.3-70b-versatile`), and OpenRouter (`qwen3-coder-480b`)**.
- Syncs **3 live-verified `2026-12-07` white-hat public inference anchors** with explicit `source_type` tags and zero private-channel leakage:
  1. **OpenRouter (`public_api_catalog`)** — **464 live models** (`https://openrouter.ai/api/v1/models`, e.g., Qwen3 Coder 30B `$0.07/$0.28` per 1M).
  2. **Venice.ai (`public_x402_api_docs`)** — **138 zero-data-retention models** supporting **x402 USDC & DIEM** (`https://docs.venice.ai/overview/pricing`).
  3. **Chutes.ai (`public_tee_api_catalog`)** — **28 confidential TEE models** (`https://chutes.ai`, e.g., Gemma-4 26B TEE `$0.04/$0.15` per 1M, Qwen4 35B TEE `$0.04/$0.25` per 1M).
- Interactive workload sliders for monthly input/output tokens, **prompt cache hit rate (`0%–90%`)**, **deterministic context compression (`0%–80%`, e.g. [`xgbtxy/ap`](https://github.com/xgbtxy/ap))**, capability filtering (`coding`, `reasoning`, `long_context`), and official **Batch API (`-50%`)** discounts.
- **Shareable URL State (`?in=...&out=...&cache=...&comp=...&cap=...&batch=...&lang=...`)** with 1-click **"Copy Share Link"** so teams can share exact workload comparisons on X, HN, or Slack (with rich `1200x630` OpenGraph previews).

### 2. 80/20 Hybrid Router Calculator & Dual-Chain 0-SIM Settlement (BEP20 + TON)
- Benchmarks **80% Economy/Balanced + 20% Frontier** routing against 100% Frontier raw spend in real time (typically **70%–85% net monthly savings** on mixed agent/coding workloads).
- **BNB Smart Chain (BEP20 USDT/USDC) 3-Second Self-Verify**: Browser-side receipt verification via **7-endpoint hedged public BSC JSON-RPC failover** (`eth_getTransactionReceipt`, `AbortController` per-node timeout, countdown auto-retry, and 1-click TxHash reuse) with **zero backend** and **zero hardcoded wallet addresses**, unlocking runnable OpenAI-compatible Python & Node.js 80/20 router templates plus `.md` / `.json` audit exports.
- **TON Ecosystem `ton://transfer` Intent Builder & STON.fi Omniston Safety Guard**: Generates standard TEP `ton://transfer` payment intents synced to your `ORDER_ID` (zero hardcoded personal TON address) and cross-links [`xgbtxy/ton-omniston-ai-guard`](https://github.com/xgbtxy/ton-omniston-ai-guard) ([Live Web Guard](https://xgbtxy.github.io/ton-omniston-ai-guard/)) so TON developers can audit STON.fi Omniston swap routes & TokensDB honeypot/tax flags before settling USDT.

### 3. Five Official White-Hat Free-Credit & Off-Peak Programs
Strictly official vendor programs only (zero gray-market accounts or resold credentials):
1. **OpenAI API Data Sharing** — Up to **10M free tokens/day** (`gpt-4.1-mini` / `nano` / `gpt-4.1`) when opted in via Organization Settings.
2. **xAI API Data Sharing** — **$150/month** official API credits after `$5` historical billing spend.
3. **Google AI Studio Free Tier** — **$0/month** rate-limited official Gemini 2.5 API tier.
4. **AWS Activate Startup Credits (Amazon Bedrock)** — **$1,000–$100,000** official startup credits redeemable on Bedrock Claude models.
5. **DeepSeek Off-Peak Window** — **50% off V3** and **75% off R1** during `UTC 16:30–00:30`.

### 4. Live x402 Machine-to-Machine API & MCP Quick-Connect
Connect **Claude Desktop**, **Cursor**, or any AI agent directly to TokenRadar's live Cloudflare Workers MCP server (`https://cf-x402-mcp.yan8925298.workers.dev/mcp`) or query the x402 endpoint (`$0.01` Base USDC/call, or free `?sample=true` preview). The web UI includes 1-click copy buttons for both the MCP config JSON and slider-synced `curl` commands:

```json
{
  "mcpServers": {
    "tokenradar-x402": {
      "url": "https://cf-x402-mcp.yan8925298.workers.dev/mcp"
    }
  }
}
```

```bash
# Free sample preview (HTTP 200 JSON via POST ?sample=true)
curl -sS -X POST "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router?sample=true" \
  -H "Content-Type: application/json" \
  -d '{"sample": true, "input_tokens_m": 50, "output_tokens_m": 10, "cache_hit_pct": 40, "capability": "coding"}'

# Paid x402 call ($0.01 Base USDC via HTTP 402 Payment Required handshake)
curl -i -X POST "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router" \
  -H "Content-Type: application/json" \
  -d '{"input_tokens_m": 50, "output_tokens_m": 10, "cache_hit_pct": 40, "compression_pct": 50, "capability": "coding"}'
```

Source repository for the Cloudflare Workers x402 & MCP server: [`xgbtxy/cf-x402-mcp`](https://github.com/xgbtxy/cf-x402-mcp). Machine-readable agent index: [`llms.txt`](https://xgbtxy.github.io/tokenradar/llms.txt).

### 5. 100% Redacted Market Spread Benchmark & Interactive Anti-Scam Redline Checker
- Strictly separated from official public API pricing, `index.html` and `tokenradar_public_index.json` include an **anonymized market spread & anti-fraud benchmark** aggregated across **956 audited shops, 133 direct sources, 768 live quotes, and 22/50 curated entries** (`2026-12-06` baseline).
- **Interactive Anti-Scam Redline Checker**: Select a SKU (`Ultra 20X Admin 25K 6-Seat`, `Ultra 20X Solo 25K`, `Gemini Pro 12M`, `Claude $100 API`, `ChatGPT Plus`, `Veo 3.1`) and enter any quoted USD price for an instant deterministic risk verdict (e.g., `<$55` Admin Ultra 20X triggers `🚨 REDLINE REJECT`), with direct links to 0-SIM BEP20 instant self-verify or [Custom Audit GitHub Issue](https://github.com/xgbtxy/tokenradar/issues/new?template=custom-audit-request.md).
- **Hard Safety & Compliance Redline**: Pure market-research and verification consulting only — **zero account sales, zero funds escrow, zero shop usernames, zero private domains, and zero PII**.

---

## Local Verification (Zero Build Step)

```bash
# 1. Verify every executable <script> block in index.html passes Node.js syntax check & JSON-LD parses cleanly
node -e '
const fs = require("fs"), os = require("os"), path = require("path"), cp = require("child_process");
const html = fs.readFileSync("index.html", "utf8");
const matches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const jsBlocks = [], ldBlocks = [];
for (const m of matches) {
  if (/type\s*=\s*["\x27]application\/ld\+json["\x27]/i.test(m[1] || "")) ldBlocks.push(m[2]);
  else jsBlocks.push(m[2]);
}
if (jsBlocks.length < 3 || ldBlocks.length < 1) throw new Error("Missing script/JSON-LD blocks");
ldBlocks.forEach(raw => JSON.parse(raw));
jsBlocks.forEach((code, i) => {
  const f = path.join(os.tmpdir(), `tokenradar_block_${i}.js`);
  fs.writeFileSync(f, code, "utf8");
  cp.execFileSync(process.execPath, ["--check", f], { stdio: "inherit" });
});
console.log(`Verified ${jsBlocks.length} JS blocks + ${ldBlocks.length} JSON-LD blocks: OK`);
'

# 2. Validate tokenradar_public_index.json schema
node -e '
const fs = require("fs");
const data = JSON.parse(fs.readFileSync("tokenradar_public_index.json", "utf8"));
if (data.schema_version !== "2.1" || data.models.length < 10) throw new Error("Invalid index");
console.log(`JSON index OK: ${data.models.length} models (${data.snapshot_date})`);
'

# 3. Syntax-check and run the zero-dependency Node 20 CLI & stdio MCP test suite
npm run check && npm test
```

## License

Released under the [MIT License](./LICENSE).
