# TokenRadar — Free LLM API Cost Calculator, 80/20 Hybrid Router & White-Hat Credits Index

[![CI & GitHub Pages](https://github.com/xgbtxy/tokenradar/actions/workflows/ci-pages.yml/badge.svg)](https://github.com/xgbtxy/tokenradar/actions/workflows/ci-pages.yml)
[![Live Web Calculator](https://img.shields.io/badge/Live_Calculator-xgbtxy.github.io%2Ftokenradar-22c55e)](https://xgbtxy.github.io/tokenradar/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Live Zero-Login Web Calculator (EN / 中文):** **https://xgbtxy.github.io/tokenradar/**  
**Machine-Readable JSON Pricing Index:** **https://xgbtxy.github.io/tokenradar/tokenradar_public_index.json**  
**LLM Agent Discovery (`llms.txt`):** **https://xgbtxy.github.io/tokenradar/llms.txt**

TokenRadar is a permanent, zero-dependency, single-file static web calculator and machine-readable JSON index for **official public LLM API pricing**, **80/20 hybrid model routing**, and **verified official white-hat free-credit / off-peak programs**.

---

## Key Capabilities

### 1. Permanent Free Official LLM API Cost Calculator & Shareable URL State
- Indexes normalized official public documentation pricing (`source_type: "official_public_docs"`, `2026-12-06` snapshot) across **12 models** from **OpenAI (`gpt-4.1` / `mini` / `nano`), Anthropic (`claude-sonnet-4` / `haiku-3.5`), Google (`gemini-2.5-pro` / `flash`), DeepSeek (`deepseek-chat` / `reasoner`), xAI (`grok-3-mini`), Groq (`llama-3.3-70b-versatile`), and OpenRouter (`qwen3-coder-480b`)**.
- Interactive workload sliders for monthly input/output tokens, **prompt cache hit rate (`0%–90%`)**, **deterministic context compression (`0%–80%`, e.g. [`xgbtxy/ap`](https://github.com/xgbtxy/ap))**, capability filtering (`coding`, `reasoning`, `long_context`), and official **Batch API (`-50%`)** discounts.
- **Shareable URL State (`?in=...&out=...&cache=...&comp=...&cap=...&batch=...&lang=...`)** with 1-click **"Copy Share Link"** so teams can share exact workload comparisons on X, HN, or Slack (with rich `1200x630` OpenGraph previews).

### 2. 80/20 Hybrid Router Calculator & Code Generator
- Benchmarks **80% Economy/Balanced + 20% Frontier** routing against 100% Frontier raw spend in real time (typically **70%–85% net monthly savings** on mixed agent/coding workloads).
- Includes browser-side 3-second BNB Smart Chain (BEP20 USDT/USDC) receipt verification via public BSC JSON-RPC (`eth_getTransactionReceipt`) with **zero backend** and **zero hardcoded wallet addresses**, unlocking runnable OpenAI-compatible Python & Node.js 80/20 router templates plus `.md` / `.json` audit exports.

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
# Free sample preview (HTTP 200 JSON)
curl -sS "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router?sample=true"

# Paid x402 call ($0.01 Base USDC via HTTP 402 Payment Required handshake)
curl -i -X POST "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router" \
  -H "Content-Type: application/json" \
  -d '{"monthly_input_m": 50, "monthly_output_m": 10, "cache_hit_pct": 40, "capability": "coding"}'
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
const data = JSON.parse(fs.readFileSync("tokenradar_public_index.json", "utf8"));
if (data.schema_version !== "2.1" || data.models.length < 10) throw new Error("Invalid index");
console.log(`JSON index OK: ${data.models.length} models (${data.snapshot_date})`);
'
```

## License

Released under the [MIT License](./LICENSE).
