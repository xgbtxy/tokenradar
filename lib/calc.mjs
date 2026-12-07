import { readFileSync } from "node:fs";

const INDEX_URL = new URL("../tokenradar_public_index.json", import.meta.url);
const PUBLIC_INDEX = JSON.parse(readFileSync(INDEX_URL, "utf8"));

export const PACKAGE_VERSION = "2.1.3";
export const SNAPSHOT_DATE = PUBLIC_INDEX.snapshot_date;
export const OFFICIAL_MODELS = Object.freeze(PUBLIC_INDEX.models);
export const FREE_CREDITS_PROGRAMS = Object.freeze(PUBLIC_INDEX.free_credits_programs);
export const PUBLIC_INFERENCE_ANCHORS = Object.freeze(PUBLIC_INDEX.public_inference_anchors || []);
export const MARKET_BENCHMARK = Object.freeze(PUBLIC_INDEX.market_benchmark);

export const LINKS = Object.freeze({
  web_calculator: MARKET_BENCHMARK.public_calculator_url || "https://xgbtxy.github.io/tokenradar/",
  json_index: "https://xgbtxy.github.io/tokenradar/tokenradar_public_index.json",
  llms_txt: MARKET_BENCHMARK.llms_txt_url || "https://xgbtxy.github.io/tokenradar/llms.txt",
  x402_api: MARKET_BENCHMARK.x402_mcp_endpoint || "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router",
  x402_sample: MARKET_BENCHMARK.x402_sample_url || "https://cf-x402-mcp.yan8925298.workers.dev/api/llm-cost-router?sample=true",
  x402_openapi: MARKET_BENCHMARK.x402_openapi_url || "https://cf-x402-mcp.yan8925298.workers.dev/openapi.json",
  x402_mcp: MARKET_BENCHMARK.x402_mcp_server_url || "https://cf-x402-mcp.yan8925298.workers.dev/mcp",
  x402_price: `$${MARKET_BENCHMARK.x402_price_usd ?? 0.01} ${MARKET_BENCHMARK.x402_price_unit || "Base USDC per call via x402"}`,
  bep20_checkout: MARKET_BENCHMARK.bep20_checkout_url || "https://xgbtxy.github.io/tip.html",
  ton_omniston_guard: MARKET_BENCHMARK.ton_omniston_guard_url || "https://xgbtxy.github.io/ton-omniston-ai-guard/",
  ton_transfer_uri_template: MARKET_BENCHMARK.ton_transfer_uri_template || "ton://transfer/<MERCHANT_TON_ADDRESS>?amount=<AMOUNT_NANOTON>&text=<ORDER_MEMO>",
  custom_audit_issue: MARKET_BENCHMARK.custom_audit_issue_url || "https://github.com/xgbtxy/tokenradar/issues/new?template=custom-audit-request.md"
});

export const VALID_CAPABILITIES = Object.freeze(["all", "coding", "reasoning", "long_context", "general", "tool_use"]);

export const REDLINE_SKU_CATALOG = Object.freeze({
  ultra_20x_admin_6seat: {
    sku: "ultra_20x_admin_6seat",
    label: "Ultra 20X Admin 25K 6-Seat",
    redline_usd: 55.0,
    verified_low_usd: 66.65,
    verified_high_usd: 67.96,
    unit: "/30d (6-seat admin)",
    reject_en: "REDLINE REJECT: Below global legal 50% promo floor (<$55) - high stolen-card/chargeback risk",
    reject_zh: "REDLINE REJECT (红线拒单): 低于全球合法 50% 促销成本底线 (<$55) - 极高黑卡/盗刷/拒付翻车风险"
  },
  ultra_20x_solo_25k: {
    sku: "ultra_20x_solo_25k",
    label: "Ultra 20X Solo 25K",
    redline_usd: 22.0,
    verified_low_usd: 30.0,
    verified_high_usd: 45.0,
    unit: "/30d solo",
    reject_en: "REDLINE REJECT: Below sustainable Ultra 20X Solo floor ($30.00 verified) - high shared/revoked or black-card risk",
    reject_zh: "REDLINE REJECT (红线拒单): 远低于核验直供底价 ($30.00) - 极高多人拼车/黑卡秒封风险"
  },
  gemini_pro_12m: {
    sku: "gemini_pro_12m",
    label: "Gemini Pro 12M",
    redline_usd: 0.5,
    verified_low_usd: 0.8,
    verified_high_usd: 2.5,
    unit: "/12m student",
    reject_en: "REDLINE REJECT: Below verified 12M student floor ($0.80) - likely expired/unverified or phishing bait",
    reject_zh: "REDLINE REJECT (红线拒单): 低于核验 12 个月学生版底价 ($0.80) - 疑似失效号/引流钓鱼"
  },
  claude_100_api: {
    sku: "claude_100_api",
    label: "Claude $100 API",
    redline_usd: 0.9,
    verified_low_usd: 1.4,
    verified_high_usd: 4.5,
    unit: "/ $100 credit",
    reject_en: "REDLINE REJECT: Below verified $100 API credit floor ($1.40) - high stolen-billing or instant-revoke risk",
    reject_zh: "REDLINE REJECT (红线拒单): 低于核验 $100 API 额度底价 ($1.40) - 极高盗刷账单/秒吊销 Key 风险"
  },
  chatgpt_plus: {
    sku: "chatgpt_plus",
    label: "ChatGPT Plus",
    redline_usd: 3.5,
    verified_low_usd: 5.5,
    verified_high_usd: 14.0,
    unit: "/mo",
    reject_en: "REDLINE REJECT: Below sustainable promo floor - high stolen-card or iOS-refund ban risk",
    reject_zh: "REDLINE REJECT (红线拒单): 低于可持续促销底价 - 极高黑卡或苹果退款封号风险"
  },
  veo_3_1: {
    sku: "veo_3_1",
    label: "Veo 3.1",
    redline_usd: 0.015,
    verified_low_usd: 0.025,
    verified_high_usd: 0.06,
    unit: "/video",
    reject_en: "REDLINE REJECT: Below direct-origin Veo 3.1 floor ($0.025/video) - likely throttled proxy or fake bait",
    reject_zh: "REDLINE REJECT (红线拒单): 低于源头 Veo 3.1 底价 ($0.025/条) - 疑似限速套壳或虚假引流"
  }
});

const REDLINE_SKU_ALIASES = Object.freeze({
  ultra20x: "ultra_20x_admin_6seat",
  "ultra-20x": "ultra_20x_admin_6seat",
  ultra_20x: "ultra_20x_admin_6seat",
  ultra20x_admin: "ultra_20x_admin_6seat",
  admin_6seat: "ultra_20x_admin_6seat",
  ultra20x_solo: "ultra_20x_solo_25k",
  ultra_solo: "ultra_20x_solo_25k",
  solo_25k: "ultra_20x_solo_25k",
  gemini: "gemini_pro_12m",
  gemini_pro: "gemini_pro_12m",
  "gemini-pro-12m": "gemini_pro_12m",
  gemini12m: "gemini_pro_12m",
  claude: "claude_100_api",
  claude100: "claude_100_api",
  "claude-100-api": "claude_100_api",
  claude_api: "claude_100_api",
  chatgpt: "chatgpt_plus",
  "chatgpt-plus": "chatgpt_plus",
  plus: "chatgpt_plus",
  veo: "veo_3_1",
  veo3: "veo_3_1",
  "veo-3-1": "veo_3_1",
  "veo3.1": "veo_3_1"
});

export function round(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}

export function normalizePercent(raw, maxPct, fallback) {
  if (raw === undefined || raw === null || raw === "") return fallback;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  const scaled = parsed > 0 && parsed < 1 ? parsed * 100 : parsed;
  return Math.min(maxPct, Math.max(0, round(scaled, 2)));
}

export function normalizePositiveNumber(raw, minVal, maxVal, fallback) {
  if (raw === undefined || raw === null || raw === "") return fallback;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(maxVal, Math.max(minVal, parsed));
}

export function resolveRedlineSkuKey(rawSku) {
  const cleaned = String(rawSku || "ultra_20x_admin_6seat").trim().toLowerCase();
  if (REDLINE_SKU_CATALOG[cleaned]) return cleaned;
  const underscored = cleaned.replace(/[\s-]+/g, "_");
  if (REDLINE_SKU_CATALOG[underscored]) return underscored;
  if (REDLINE_SKU_ALIASES[cleaned]) return REDLINE_SKU_ALIASES[cleaned];
  if (REDLINE_SKU_ALIASES[underscored]) return REDLINE_SKU_ALIASES[underscored];
  return null;
}

export function buildCalculatorUrl({
  monthlyInputM = 50,
  monthlyOutputM = 10,
  cacheHitPct = 40,
  compressionPct = 0,
  capability = "all",
  provider = "all",
  useBatch = false,
  lang = "en"
} = {}) {
  const params = new URLSearchParams();
  params.set("in", String(Math.min(500, Math.max(1, Math.round(monthlyInputM)))));
  params.set("out", String(Math.min(100, Math.max(1, Math.round(monthlyOutputM)))));
  params.set("cache", String(Math.min(90, Math.max(0, Math.round(cacheHitPct)))));
  params.set("comp", String(Math.min(80, Math.max(0, Math.round(compressionPct)))));
  const webCap = ["all", "coding", "reasoning", "long_context"].includes(capability) ? capability : "all";
  params.set("cap", webCap);
  params.set("batch", useBatch ? "1" : "0");
  params.set("lang", lang === "zh" ? "zh" : "en");
  if (provider && provider !== "all") {
    params.set("provider", provider);
  }
  return `${LINKS.web_calculator}?${params.toString()}`;
}

export function calcModelCost(model, {
  monthlyInputM = 50,
  monthlyOutputM = 10,
  cacheHitPct = 40,
  compressionPct = 0,
  useBatch = false
} = {}) {
  const base = monthlyInputM * model.input_per_1m + monthlyOutputM * model.output_per_1m;
  const effIn = monthlyInputM * (1 - compressionPct / 100);
  const cachedIn = effIn * (cacheHitPct / 100);
  const rawIn = (effIn - cachedIn) * model.input_per_1m + cachedIn * model.cached_input_per_1m;
  const rawOut = monthlyOutputM * model.output_per_1m;
  const mult = useBatch ? 1 - (model.batch_discount_pct || 0) / 100 : 1;
  const opt = (rawIn + rawOut) * mult;
  const save = Math.max(0, base - opt);
  const pct = base > 0 ? (save / base) * 100 : 0;
  return {
    base_monthly_usd: round(base, 2),
    optimized_monthly_usd: round(opt, 2),
    savings_monthly_usd: round(save, 2),
    savings_pct: round(pct, 1),
    _raw_opt: opt,
    _raw_base: base
  };
}

export function estimateLlmCost({
  monthlyInputM = 50,
  monthlyOutputM = 10,
  cacheHitPct = 40,
  compressionPct = 0,
  capability = "all",
  provider = "all",
  useBatch = false
} = {}) {
  const inM = normalizePositiveNumber(monthlyInputM, 0.01, 100000, 50);
  const outM = normalizePositiveNumber(monthlyOutputM, 0, 100000, 10);
  const cachePct = normalizePercent(cacheHitPct, 90, 40);
  const compPct = normalizePercent(compressionPct, 80, 0);
  const cap = String(capability || "all").trim().toLowerCase();
  const prov = String(provider || "all").trim();
  const batch = Boolean(useBatch);

  const filtered = OFFICIAL_MODELS.filter((m) => {
    const capOk = cap === "all" || (Array.isArray(m.capabilities) && m.capabilities.includes(cap));
    const provOk = prov.toLowerCase() === "all" || m.provider.toLowerCase() === prov.toLowerCase();
    return capOk && provOk;
  });

  const scope = filtered.length ? filtered : OFFICIAL_MODELS;
  const ranked = scope
    .map((model) => {
      const c = calcModelCost(model, {
        monthlyInputM: inM,
        monthlyOutputM: outM,
        cacheHitPct: cachePct,
        compressionPct: compPct,
        useBatch: batch
      });
      return {
        id: model.id,
        provider: model.provider,
        model_name: model.model_name,
        tier: model.tier,
        input_per_1m: model.input_per_1m,
        output_per_1m: model.output_per_1m,
        cached_input_per_1m: model.cached_input_per_1m,
        batch_discount_pct: model.batch_discount_pct,
        base_monthly_usd: c.base_monthly_usd,
        optimized_monthly_usd: c.optimized_monthly_usd,
        savings_monthly_usd: c.savings_monthly_usd,
        savings_pct: c.savings_pct,
        official_docs_url: model.official_docs_url,
        _raw_opt: c._raw_opt
      };
    })
    .sort((a, b) => a._raw_opt - b._raw_opt);

  const frontiers = scope.filter((m) => m.tier === "frontier");
  const routines = scope.filter((m) => m.tier !== "frontier");
  const topFrontier = (frontiers.length ? frontiers : scope)
    .slice()
    .sort((a, b) => (b.input_per_1m * 0.75 + b.output_per_1m * 0.25) - (a.input_per_1m * 0.75 + a.output_per_1m * 0.25))[0];
  const topRoutine = (routines.length ? routines : scope)
    .slice()
    .sort((a, b) => (a.input_per_1m * 0.75 + a.output_per_1m * 0.25) - (b.input_per_1m * 0.75 + b.output_per_1m * 0.25))[0];

  const pureFrontier = calcModelCost(topFrontier, {
    monthlyInputM: inM,
    monthlyOutputM: outM,
    cacheHitPct: 0,
    compressionPct: 0,
    useBatch: false
  })._raw_opt;
  const hybridOpt =
    calcModelCost(topRoutine, {
      monthlyInputM: inM * 0.8,
      monthlyOutputM: outM * 0.8,
      cacheHitPct: cachePct,
      compressionPct: compPct,
      useBatch: batch
    })._raw_opt +
    calcModelCost(topFrontier, {
      monthlyInputM: inM * 0.2,
      monthlyOutputM: outM * 0.2,
      cacheHitPct: cachePct,
      compressionPct: compPct,
      useBatch: batch
    })._raw_opt;

  const hybridSaved = Math.max(0, pureFrontier - hybridOpt);
  const hybridPct = pureFrontier > 0 ? (hybridSaved / pureFrontier) * 100 : 0;

  const models = ranked.map(({ _raw_opt, ...publicRow }) => publicRow);
  const calculatorUrl = buildCalculatorUrl({
    monthlyInputM: inM,
    monthlyOutputM: outM,
    cacheHitPct: cachePct,
    compressionPct: compPct,
    capability: cap,
    provider: prov,
    useBatch: batch
  });

  return {
    schema_version: PUBLIC_INDEX.schema_version,
    snapshot_date: SNAPSHOT_DATE,
    source_type: PUBLIC_INDEX.source_type,
    workload: {
      monthly_input_m: inM,
      monthly_output_m: outM,
      cache_hit_pct: cachePct,
      compression_pct: compPct,
      capability: cap,
      provider: prov,
      use_batch: batch
    },
    cheapest_model: models[0],
    hybrid_80_20: {
      routine_share_pct: 80,
      routine_model: topRoutine.id,
      routine_model_name: topRoutine.model_name,
      frontier_share_pct: 20,
      frontier_model: topFrontier.id,
      frontier_model_name: topFrontier.model_name,
      pure_frontier_monthly_usd: round(pureFrontier, 2),
      hybrid_monthly_usd: round(hybridOpt, 2),
      monthly_savings_usd: round(hybridSaved, 2),
      annual_savings_usd: round(hybridSaved * 12, 2),
      savings_pct: round(hybridPct, 1)
    },
    models,
    public_inference_anchors: PUBLIC_INFERENCE_ANCHORS,
    links: {
      calculator_url: calculatorUrl,
      instant_audit_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack`,
      ton_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack&net=TON`,
      ton_omniston_guard_url: LINKS.ton_omniston_guard,
      x402_api_url: LINKS.x402_api,
      x402_mcp_url: LINKS.x402_mcp,
      x402_price: LINKS.x402_price,
      bep20_checkout_url: LINKS.bep20_checkout,
      custom_audit_issue_url: LINKS.custom_audit_issue
    }
  };
}

export function listOfficialFreeCredits({
  monthlyInputM = 50,
  monthlyOutputM = 10,
  cacheHitPct = 40
} = {}) {
  const inM = normalizePositiveNumber(monthlyInputM, 0.01, 100000, 50);
  const outM = normalizePositiveNumber(monthlyOutputM, 0, 100000, 10);
  const cachePct = normalizePercent(cacheHitPct, 90, 40);
  const totalM = inM + outM;
  const byId = Object.fromEntries(OFFICIAL_MODELS.map((m) => [m.id, m]));

  const programs = FREE_CREDITS_PROGRAMS.map((prog) => {
    const model = (prog.eligible_model_ids || []).map((id) => byId[id]).find(Boolean);
    const base = model
      ? calcModelCost(model, {
          monthlyInputM: inM,
          monthlyOutputM: outM,
          cacheHitPct: cachePct,
          compressionPct: 0,
          useBatch: false
        })._raw_opt
      : 0;
    let eff = base;
    if (prog.credit_type === "free_daily_tokens") {
      const freeM = (prog.daily_free_tokens_m || 0) * 30;
      eff = totalM > 0 ? base * Math.max(0, (totalM - freeM) / totalM) : 0;
    } else if (prog.credit_type === "monthly_usd_credit" || prog.credit_type === "startup_grant_usd") {
      eff = Math.max(0, base - (prog.monthly_credit_usd || 0));
    } else if (prog.credit_type === "off_peak_discount") {
      const disc = model && model.id.includes("reasoner") ? (prog.max_discount_pct || 75) : (prog.discount_pct || 50);
      eff = base * (1 - 0.5 * (disc / 100));
    }
    const saved = Math.max(0, base - eff);
    const effPer1m = totalM > 0 ? eff / totalM : 0;
    return {
      id: prog.id,
      provider: prog.provider,
      program_name: prog.program_name,
      credit_type: prog.credit_type,
      reference_model: model ? model.id : null,
      reference_model_name: model ? model.model_name : null,
      eligible_model_ids: prog.eligible_model_ids,
      base_monthly_usd: round(base, 2),
      effective_monthly_usd: round(eff, 2),
      estimated_monthly_savings_usd: round(saved, 2),
      effective_per_1m_usd: round(effPer1m, 4),
      requirements: prog.requirements,
      official_docs_url: prog.official_docs_url
    };
  });

  return {
    schema_version: PUBLIC_INDEX.schema_version,
    snapshot_date: SNAPSHOT_DATE,
    compliance_note: "100% official vendor free-credit & off-peak programs only. Zero gray-market accounts.",
    workload: {
      monthly_input_m: inM,
      monthly_output_m: outM,
      cache_hit_pct: cachePct
    },
    program_count: programs.length,
    programs,
    public_inference_anchors: PUBLIC_INFERENCE_ANCHORS,
    links: {
      calculator_url: `${LINKS.web_calculator}?tab=credits`,
      instant_audit_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack`,
      ton_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack&net=TON`,
      ton_omniston_guard_url: LINKS.ton_omniston_guard,
      x402_api_url: LINKS.x402_api,
      bep20_checkout_url: LINKS.bep20_checkout,
      custom_audit_issue_url: LINKS.custom_audit_issue
    }
  };
}

export function evaluateRedlineQuote({ sku = "ultra_20x_admin_6seat", quotedUsd, lang = "en" } = {}) {
  const resolvedKey = resolveRedlineSkuKey(sku);
  if (!resolvedKey) {
    return {
      ok: false,
      error: `Unknown SKU "${sku}". Supported SKUs: ${Object.keys(REDLINE_SKU_CATALOG).join(", ")} (aliases: ultra20x, solo_25k, gemini, claude100, chatgpt, veo)`,
      supported_skus: Object.keys(REDLINE_SKU_CATALOG)
    };
  }

  const entry = REDLINE_SKU_CATALOG[resolvedKey];
  const price = Number(quotedUsd);
  const isZh = String(lang || "en").toLowerCase() === "zh";

  if (!Number.isFinite(price) || price <= 0) {
    return {
      ok: false,
      error: "quoted_usd must be a positive number.",
      sku: entry.sku,
      label: entry.label,
      redline_usd: entry.redline_usd,
      verified_band_usd: [entry.verified_low_usd, entry.verified_high_usd]
    };
  }

  let level;
  let verdict;
  let headline;
  let detail;

  if (price < entry.redline_usd) {
    level = "reject";
    verdict = "REDLINE_REJECT";
    headline = isZh ? entry.reject_zh : entry.reject_en;
    detail = isZh
      ? `${entry.label} 报价 $${price} < 安全红线 $${entry.redline_usd}（实盘核验区间 $${entry.verified_low_usd}-${entry.verified_high_usd} ${entry.unit}）。强烈建议直接拒单。`
      : `${entry.label} quote $${price} < redline $${entry.redline_usd} (verified direct-source band: $${entry.verified_low_usd}-$${entry.verified_high_usd} ${entry.unit}). Reject immediately.`;
  } else if (price < entry.verified_low_usd) {
    level = "caution";
    verdict = "CAUTION_BELOW_FLOOR";
    headline = isZh
      ? `CAUTION: 高于红线 ($${entry.redline_usd}) 但低于直供核验底价 ($${entry.verified_low_usd})`
      : `CAUTION: Above redline ($${entry.redline_usd}) but below verified direct-source floor ($${entry.verified_low_usd})`;
    detail = isZh
      ? `${entry.label} 报价 $${price} 偏低（核验区间 $${entry.verified_low_usd}-${entry.verified_high_usd} ${entry.unit}）。付款前务必索要当月官方账单与质保凭证。`
      : `${entry.label} quote $${price} undercuts verified direct-source floor ($${entry.verified_low_usd}-$${entry.verified_high_usd} ${entry.unit}). Require live billing proof and warranty SLA before paying.`;
  } else if (price <= entry.verified_high_usd) {
    level = "verified";
    verdict = "VERIFIED_BAND";
    headline = isZh
      ? `VERIFIED BAND: 命中实盘直供核验区间 ($${entry.verified_low_usd}-$${entry.verified_high_usd} ${entry.unit})`
      : `VERIFIED BAND: Matches anonymized direct-source benchmark ($${entry.verified_low_usd}-$${entry.verified_high_usd} ${entry.unit})`;
    detail = isZh
      ? `${entry.label} 报价 $${price} 处于 956 店 / 133 直供源聚合合理区间内。仍请确认非拼车/非黑卡售后条款。`
      : `${entry.label} quote $${price} sits inside our 956-shop / 133-direct-source benchmark band. Still verify warranty SLA.`;
  } else {
    level = "high";
    verdict = "ABOVE_VERIFIED_FLOOR";
    headline = isZh
      ? `ABOVE FLOOR: 报价高于实盘核验上限 ($${entry.verified_high_usd} ${entry.unit})`
      : `ABOVE VERIFIED FLOOR: Paying above direct-source band ($${entry.verified_low_usd}-$${entry.verified_high_usd} ${entry.unit})`;
    detail = isZh
      ? `${entry.label} 报价 $${price} 存在溢价空间；可对比官方 80/20 混合 API 路由或定制底价核验。`
      : `${entry.label} quote $${price} carries a markup over direct-source benchmarks. Compare with 80/20 official API routing or request a verified audit.`;
  }

  return {
    ok: true,
    snapshot_date: MARKET_BENCHMARK.baseline_date || SNAPSHOT_DATE,
    sample_scope: MARKET_BENCHMARK.sample_scope,
    compliance_note: MARKET_BENCHMARK.compliance_note,
    sku: entry.sku,
    label: entry.label,
    unit: entry.unit,
    quoted_usd: price,
    redline_usd: entry.redline_usd,
    verified_low_usd: entry.verified_low_usd,
    verified_high_usd: entry.verified_high_usd,
    level,
    verdict,
    headline,
    detail,
    links: {
      redline_checker_url: `${LINKS.web_calculator}?tab=benchmark&sku=${encodeURIComponent(entry.sku)}&price=${encodeURIComponent(String(price))}&lang=${isZh ? "zh" : "en"}`,
      instant_audit_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=stack_audit_pack`,
      weekly_radar_checkout_url: `${LINKS.web_calculator}?tab=checkout&tier=weekly_floor_radar`,
      x402_api_url: LINKS.x402_api,
      bep20_checkout_url: LINKS.bep20_checkout,
      ton_omniston_guard_url: LINKS.ton_omniston_guard,
      custom_audit_issue_url: LINKS.custom_audit_issue
    }
  };
}
