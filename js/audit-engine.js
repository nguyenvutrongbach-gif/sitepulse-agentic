// Deterministic client-side auditing, 20-AI-crawler robots.txt evaluation,
// B2B lead hygiene cleaning, and Pay-Per-Event cloud cost estimation.
// Zero network dependencies, zero fabrication, pure ES module compatible with both browser and Node tests.

export const AI_CRAWLERS = [
  { name: "OAI-SearchBot", owner: "OpenAI", purpose: "ChatGPT Search indexing", category: "search" },
  { name: "ChatGPT-User", owner: "OpenAI", purpose: "User-initiated ChatGPT browsing", category: "search" },
  { name: "GPTBot", owner: "OpenAI", purpose: "Model training", category: "training" },
  { name: "Claude-SearchBot", owner: "Anthropic", purpose: "Claude Search indexing", category: "search" },
  { name: "Claude-User", owner: "Anthropic", purpose: "User-initiated Claude fetching", category: "search" },
  { name: "ClaudeBot", owner: "Anthropic", purpose: "Model training", category: "training" },
  { name: "PerplexityBot", owner: "Perplexity", purpose: "Perplexity AI answer indexing", category: "search" },
  { name: "Perplexity-User", owner: "Perplexity", purpose: "User-initiated Perplexity browsing", category: "search" },
  { name: "Google-Extended", owner: "Google", purpose: "Gemini training & grounding control", category: "training" },
  { name: "GoogleOther", owner: "Google", purpose: "Google R&D & AI crawling", category: "training" },
  { name: "Applebot-Extended", owner: "Apple", purpose: "Apple Intelligence training", category: "training" },
  { name: "DuckAssistBot", owner: "DuckDuckGo", purpose: "Duck.ai search answers", category: "search" },
  { name: "MistralAI-User", owner: "Mistral", purpose: "Le Chat browsing", category: "search" },
  { name: "YouBot", owner: "You.com", purpose: "You.com AI search", category: "search" },
  { name: "Meta-ExternalFetcher", owner: "Meta", purpose: "Meta AI real-time fetch", category: "search" },
  { name: "Meta-ExternalAgent", owner: "Meta", purpose: "Meta model training", category: "training" },
  { name: "CCBot", owner: "Common Crawl", purpose: "Open dataset for AI training", category: "training" },
  { name: "Bytespider", owner: "ByteDance", purpose: "Model training", category: "training" },
  { name: "Amazonbot", owner: "Amazon", purpose: "Alexa & Rufus AI indexing", category: "training" },
  { name: "cohere-ai", owner: "Cohere", purpose: "Enterprise retrieval & training", category: "training" },
];

export const CLOUD_CATALOG = [
  {
    id: "dataset-merge-dedup",
    name: "Merge, Deduplicate & Clean Datasets v0.3",
    unit: "1,000 rows",
    unitSize: 1000,
    pricePerUnitUsd: 0.04,
    incumbentLowUsd: 0.20,
    incumbentHighUsd: 1.00,
    url: "https://apify.com/b123bg/dataset-merge-dedup",
    highlights: "30,000 rows/sec streaming, root _domain & _companySlug merge, 260+ disposable email detection, free Excel CSV.",
  },
  {
    id: "website-tech-stack-detector",
    name: "Website Tech Stack, DNS, SSL & B2B Detector v1.2",
    unit: "1,000 sites",
    unitSize: 1000,
    pricePerUnitUsd: 1.00,
    incumbentLowUsd: 2.00,
    incumbentHighUsd: 4.00,
    url: "https://apify.com/b123bg/website-tech-stack-detector",
    highlights: "370+ technologies, OWASP headers (A-F), TLS/SSL expiry days, MX/SPF/DKIM/DMARC/MTA-STS/BIMI score.",
  },
  {
    id: "ats-career-jobs-scraper",
    name: "ATS & Workday Jobs Scraper v1.2",
    unit: "1,000 jobs",
    unitSize: 1000,
    pricePerUnitUsd: 0.80,
    incumbentLowUsd: 2.00,
    incumbentHighUsd: 7.00,
    url: "https://apify.com/b123bg/ats-career-jobs-scraper",
    highlights: "10 official public ATS JSON APIs (Workday, Greenhouse, Ashby, Lever, Rippling), 158 built-in boards, USD salaries.",
  },
  {
    id: "website-health-audit",
    name: "Website Health, SEO, Core Web Vitals & GEO Auditor v0.3",
    unit: "1,000 pages",
    unitSize: 1000,
    pricePerUnitUsd: 2.50,
    incumbentLowUsd: 4.00,
    incumbentHighUsd: 40.00,
    url: "https://apify.com/b123bg/website-health-audit",
    highlights: "55+ technical SEO, CWV HTML & Lighthouse v5 checks, 20 AI crawlers, /llms.txt, Free CSV & HTML report.",
  },
  {
    id: "pdf-to-markdown",
    name: "PDF to Markdown & RAG Chunks v0.3",
    unit: "1,000 pages",
    unitSize: 1000,
    pricePerUnitUsd: 0.50,
    incumbentLowUsd: 1.00,
    incumbentHighUsd: 2.50,
    url: "https://apify.com/b123bg/pdf-to-markdown",
    highlights: "2-column reading order, GFM tables + Free TABLES_CSV & SEARCH_HITS_CSV, page-cited keyword search, RAG chunks.",
  },
];

export const SERVICE_TIERS = [
  {
    id: "diagnostic",
    name: "Tier 1: Full Diagnostic Blueprint",
    priceUsd: 199,
    turnaroundDays: 2,
    scope: "Up to 500 pages crawled, Mobile/Desktop Lighthouse v5, 20-AI-Bot policy matrix, SSL/DMARC audit, Excel fix workbook & starter /llms.txt.",
  },
  {
    id: "done-for-you",
    name: "Tier 2: Done-For-You 95-100/100 Sprint",
    priceUsd: 499,
    turnaroundDays: 5,
    scope: "Everything in Tier 1 plus production /llms.txt, Schema.org JSON-LD, OWASP security headers, CWV image/script fixes & verified Before/After re-audit.",
  },
  {
    id: "monthly-guard",
    name: "Tier 3: Monthly AI & SEO Guard",
    priceUsd: 249,
    turnaroundDays: 30,
    scope: "Automated weekly 404, SSL expiry, DMARC & AI-bot regression monitoring with monthly executive digest.",
  },
];

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com",
  "yopmail.com", "throwawaymail.com", "sharklasers.com", "trashmail.com",
  "dispostable.com", "getnada.com", "maildrop.cc", "fakeinbox.com",
]);

const ROLE_PREFIXES = new Set([
  "info", "support", "sales", "admin", "contact", "hello", "help",
  "billing", "noreply", "no-reply", "office", "team", "careers", "hr",
]);

const MULTI_TENANT_SUFFIXES = [
  "pages.dev", "workers.dev", "vercel.app", "netlify.app", "github.io",
  "myshopify.com", "webflow.io", "substack.com", "notion.site", "herokuapp.com",
];

export const PRESET_SNAPSHOTS = {
  broken_saas: {
    siteName: "CloudMetrics Demo (Unoptimized)",
    url: "https://demo-saas.example/",
    hasLlmsTxt: false,
    hasAgentManifest: false,
    hasHsts: false,
    hasCsp: false,
    html: `<!DOCTYPE html>
<html>
<head>
  <title>Home</title>
  <script src="/legacy-bundle.js"></script>
  <script src="/analytics-sync.js"></script>
</head>
<body>
  <div class="hero">
    <img src="/banner.jpg">
    <img src="/logo.png">
    <p>Welcome to our analytics software.</p>
    <a href="/pricing">See pricing</a>
  </div>
</body>
</html>`,
    robotsTxt: `User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: PerplexityBot\nDisallow: /\n\nUser-agent: Claude-SearchBot\nDisallow: /`,
  },
  ai_ready: {
    siteName: "DataForge Suite (100/100 AI-Ready)",
    url: "https://dataforge-tools.pages.dev/",
    hasLlmsTxt: true,
    hasAgentManifest: true,
    hasHsts: true,
    hasCsp: true,
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DataForge Suite — 5 Cloud APIs &amp; MCP Tools for AI Agents</title>
  <meta name="description" content="Five ultra-lean Pay-Per-Event Apify APIs and Open Agentic Web tools for lead dedup, tech stack, ATS jobs, SEO/GEO audits, and 2-column PDF RAG chunks.">
  <link rel="canonical" href="https://dataforge-tools.pages.dev/">
  <meta property="og:title" content="DataForge Suite — Cloud APIs & MCP Tools">
  <meta property="og:description" content="Test 5 tools free in your browser or scale on Apify Cloud.">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"DataForge Suite","url":"https://dataforge-tools.pages.dev/"}</script>
</head>
<body>
  <main>
    <h1>DataForge Suite — Deterministic APIs for AI Agents</h1>
    <p>Clean B2B leads, inspect 370+ web technologies, scrape 10 ATS job feeds, audit SEO/GEO readiness, and parse multi-column PDFs with transparent Pay-Per-Event pricing.</p>
    <img src="/assets/og-banner.png" alt="DataForge Architecture" width="1344" height="756">
  </main>
</body>
</html>`,
    robotsTxt: `User-agent: *\nAllow: /\nSitemap: https://dataforge-tools.pages.dev/sitemap.xml\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /`,
  },
};

export function auditHtmlSnapshot({
  url = "https://example.com/",
  html = "",
  hasLlmsTxt = false,
  hasAgentManifest = false,
  hasHsts = false,
  hasCsp = false,
} = {}) {
  const src = String(html || "").trim();
  if (!src) {
    return { ok: false, reason: "Provide a non-empty HTML snippet to audit." };
  }
  const issues = [];
  const addIssue = (code, severity, category, message, recommendation) => {
    issues.push({ code, severity, category, message, recommendation });
  };

  const headMatch = src.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : "";
  const hasHtmlLang = /<html\b[^>]*\blang\s*=\s*["'][^"']+["']/i.test(src);
  const hasViewport = /<meta\b[^>]*name\s*=\s*["']viewport["']/i.test(src);
  const titleMatch = src.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";
  const descMatch = src.match(/<meta\b[^>]*name\s*=\s*["']description["'][^>]*content\s*=\s*["']([^"']*)["']/i)
    || src.match(/<meta\b[^>]*content\s*=\s*["']([^"']*)["'][^>]*name\s*=\s*["']description["']/i);
  const descText = descMatch ? descMatch[1].trim() : "";
  const hasCanonical = /<link\b[^>]*rel\s*=\s*["']canonical["']/i.test(src);
  const hasOgTitle = /<meta\b[^>]*property\s*=\s*["']og:title["']/i.test(src);
  const hasTwitterCard = /<meta\b[^>]*name\s*=\s*["']twitter:card["']/i.test(src);
  const hasJsonLd = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["']/i.test(src);
  const hasMain = /<main\b/i.test(src);
  const h1Count = (src.match(/<h1\b/gi) || []).length;

  const imgs = src.match(/<img\b[^>]*>/gi) || [];
  let imgsMissingAlt = 0;
  let imgsMissingDim = 0;
  for (const tag of imgs) {
    if (!/\balt\s*=\s*["'][^"']*["']/i.test(tag)) imgsMissingAlt++;
    if (!/\bwidth\s*=/i.test(tag) || !/\bheight\s*=/i.test(tag)) imgsMissingDim++;
  }

  const headScripts = head.match(/<script\b[^>]*\bsrc\s*=/gi) || [];
  let renderBlockingScripts = 0;
  for (const s of headScripts) {
    if (!/\b(defer|async)\b/i.test(s) && !/type\s*=\s*["']module["']/i.test(s)) {
      renderBlockingScripts++;
    }
  }

  const plainText = src
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;

  let technical = 100;
  let seo = 100;
  let accessibility = 100;
  let ai = 100;
  let security = 100;

  if (!hasViewport) {
    technical -= 18;
    addIssue("VIEWPORT_MISSING", "critical", "technical", "Missing mobile viewport meta tag", "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">.");
  }
  if (renderBlockingScripts > 0) {
    technical -= Math.min(24, renderBlockingScripts * 12);
    addIssue("RENDER_BLOCKING_SCRIPTS", "warning", "technical", `${renderBlockingScripts} render-blocking script(s) in <head>`, "Add defer, async, or type=\"module\" or move scripts to the end of <body>.");
  }
  if (imgsMissingDim > 0) {
    technical -= Math.min(18, imgsMissingDim * 9);
    addIssue("IMG_MISSING_DIMENSIONS", "warning", "technical", `${imgsMissingDim} image(s) missing width/height attributes (CLS risk)`, "Set explicit width and height attributes on every <img> to prevent layout shift.");
  }

  if (!titleText) {
    seo -= 25;
    addIssue("TITLE_MISSING", "critical", "seo", "Missing <title> element", "Add a descriptive 35-60 character <title>.");
  } else if (titleText.length < 15 || titleText.length > 65) {
    seo -= 12;
    addIssue("TITLE_LENGTH", "warning", "seo", `Title length is ${titleText.length} chars (target 15-60)`, "Rewrite <title> to clearly state brand and core offer in 35-60 characters.");
  }
  if (!descText) {
    seo -= 22;
    addIssue("META_DESCRIPTION_MISSING", "critical", "seo", "Missing meta description", "Add a 110-160 character <meta name=\"description\"> summarizing page value.");
  } else if (descText.length < 60 || descText.length > 165) {
    seo -= 10;
    addIssue("META_DESCRIPTION_LENGTH", "warning", "seo", `Meta description length is ${descText.length} chars`, "Keep meta description between 110 and 160 characters.");
  }
  if (!hasCanonical) {
    seo -= 12;
    addIssue("CANONICAL_MISSING", "warning", "seo", "Missing rel=\"canonical\" link", "Declare <link rel=\"canonical\" href=\"...\"> to prevent duplicate indexing.");
  }
  if (h1Count === 0) {
    seo -= 18;
    addIssue("H1_MISSING", "critical", "seo", "No <h1> main heading found", "Add exactly one descriptive <h1> heading per page.");
  } else if (h1Count > 1) {
    seo -= 8;
    addIssue("MULTIPLE_H1", "notice", "seo", `Found ${h1Count} <h1> headings`, "Use a single <h1> for the primary title and <h2>/<h3> for subsections.");
  }
  if (!hasOgTitle || !hasTwitterCard) {
    seo -= 8;
    addIssue("SOCIAL_CARDS_INCOMPLETE", "notice", "seo", "Incomplete OpenGraph or Twitter/X card metadata", "Add og:title, og:description, og:image, and twitter:card tags.");
  }

  if (!hasHtmlLang) {
    accessibility -= 20;
    addIssue("HTML_LANG_MISSING", "warning", "accessibility", "Missing lang attribute on <html>", "Set <html lang=\"en\"> (or primary language BCP-47 code).");
  }
  if (imgsMissingAlt > 0) {
    accessibility -= Math.min(30, imgsMissingAlt * 15);
    addIssue("IMG_ALT_MISSING", "critical", "accessibility", `${imgsMissingAlt} image(s) missing alt text`, "Add descriptive alt attributes (or alt=\"\" for purely decorative icons).");
  }
  if (!hasMain) {
    accessibility -= 12;
    addIssue("MAIN_LANDMARK_MISSING", "notice", "accessibility", "No <main> semantic landmark found", "Wrap primary content inside <main> for screen readers and AI parsers.");
  }

  if (!hasJsonLd) {
    ai -= 22;
    addIssue("STRUCTURED_DATA_MISSING", "warning", "ai", "No Schema.org JSON-LD structured data", "Embed Organization/Product/FAQ JSON-LD so Google and AI engines verify entity facts.");
  }
  if (!hasLlmsTxt) {
    ai -= 25;
    addIssue("LLMS_TXT_MISSING", "warning", "ai", "No /llms.txt directory declared", "Publish /llms.txt at the domain root to guide ChatGPT, Claude, and Perplexity.");
  }
  if (!hasAgentManifest) {
    ai -= 15;
    addIssue("AGENT_MANIFEST_MISSING", "notice", "ai", "No Open Agentic Web /agent-manifest.json published", "Publish /agent-manifest.json with CORS to make the site discoverable by browser agents.");
  }
  if (wordCount < 25) {
    ai -= 12;
    addIssue("THIN_CONTENT", "warning", "ai", `Thin readable body text (${wordCount} words)`, "Add factual headings, pricing/specs, and FAQs for stronger AI citation grounding.");
  }

  if (!hasHsts) {
    security -= 25;
    addIssue("HSTS_MISSING", "warning", "security", "Strict-Transport-Security (HSTS) header not enabled", "Send Strict-Transport-Security: max-age=31536000; includeSubDomains; preload.");
  }
  if (!hasCsp) {
    security -= 25;
    addIssue("CSP_MISSING", "warning", "security", "Content-Security-Policy (CSP) header not configured", "Add a restrictive Content-Security-Policy protecting scripts, frames, and connections.");
  }

  const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
  const categories = {
    technical: clamp(technical),
    seo: clamp(seo),
    accessibility: clamp(accessibility),
    ai: clamp(ai),
    security: clamp(security),
  };
  const overall = clamp(
    categories.technical * 0.20
    + categories.seo * 0.25
    + categories.accessibility * 0.15
    + categories.ai * 0.25
    + categories.security * 0.15
  );
  const grade = overall >= 90 ? "A" : overall >= 80 ? "B" : overall >= 70 ? "C" : overall >= 60 ? "D" : "F";

  let hostname = "example.com";
  let origin = "https://example.com";
  try {
    const u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
    hostname = u.hostname;
    origin = u.origin;
  } catch {
    // keep default
  }

  const generatedLlmsTxt = `# ${titleText || hostname}\n\n> ${descText || `Official machine-readable overview for ${hostname}.`}\n\n- Website: ${origin}/\n- Sitemap: ${origin}/sitemap.xml\n- Open Agentic Manifest: ${origin}/agent-manifest.json\n`;
  const generatedHeaders = `/*\n  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/agent-manifest.json\n  Access-Control-Allow-Origin: *\n`;

  return {
    ok: true,
    url: origin + "/",
    hostname,
    overall,
    grade,
    categories,
    metrics: {
      titleLength: titleText.length,
      descriptionLength: descText.length,
      h1Count,
      wordCount,
      imagesTotal: imgs.length,
      imagesMissingAlt: imgsMissingAlt,
      imagesMissingDimensions: imgsMissingDim,
      renderBlockingScripts,
      hasJsonLd,
      hasLlmsTxt: Boolean(hasLlmsTxt),
      hasAgentManifest: Boolean(hasAgentManifest),
    },
    issueCounts: {
      critical: issues.filter((i) => i.severity === "critical").length,
      warning: issues.filter((i) => i.severity === "warning").length,
      notice: issues.filter((i) => i.severity === "notice").length,
      total: issues.length,
    },
    issues,
    generatedLlmsTxt,
    generatedHeaders,
  };
}

export function evaluateRobotsAiCrawlers(robotsTxt = "") {
  const text = String(robotsTxt || "");
  const lines = text.split(/\r?\n/);
  const groups = [];
  let current = null;
  let lastWasDirective = false;

  for (const raw of lines) {
    const clean = raw.replace(/#.*$/, "").trim();
    if (!clean) continue;
    const colon = clean.indexOf(":");
    if (colon === -1) continue;
    const key = clean.slice(0, colon).trim().toLowerCase();
    const val = clean.slice(colon + 1).trim();

    if (key === "user-agent") {
      if (!current || lastWasDirective) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(val.toLowerCase());
      lastWasDirective = false;
    } else if (current && (key === "allow" || key === "disallow")) {
      current.rules.push({ type: key, path: val });
      lastWasDirective = true;
    }
  }

  const evalBot = (botName) => {
    const low = botName.toLowerCase();
    const specific = groups.filter((g) => g.agents.includes(low));
    const wildcard = groups.filter((g) => g.agents.includes("*"));
    const matched = specific.length > 0 ? specific : wildcard;
    const ruleSource = specific.length > 0 ? "specific" : (wildcard.length > 0 ? "wildcard" : "default-allow");

    let bestLen = -1;
    let allowed = true;
    for (const g of matched) {
      for (const r of g.rules) {
        if (r.path === "" && r.type === "disallow") continue;
        if (r.path === "/" || r.path === "/*") {
          const len = r.path.length;
          if (len > bestLen || (len === bestLen && r.type === "allow")) {
            bestLen = len;
            allowed = r.type === "allow";
          }
        }
      }
    }
    return { status: allowed ? "allowed" : "blocked", ruleSource };
  };

  const results = AI_CRAWLERS.map((c) => {
    const verdict = evalBot(c.name);
    return { ...c, ...verdict };
  });

  const searchBots = results.filter((r) => r.category === "search");
  const trainingBots = results.filter((r) => r.category === "training");
  const blockedSearch = searchBots.filter((r) => r.status === "blocked");
  const blockedTraining = trainingBots.filter((r) => r.status === "blocked");

  return {
    ok: true,
    totalBotsChecked: results.length,
    searchAllowedCount: searchBots.length - blockedSearch.length,
    searchBlockedCount: blockedSearch.length,
    trainingAllowedCount: trainingBots.length - blockedTraining.length,
    trainingBlockedCount: blockedTraining.length,
    blockedSearchBots: blockedSearch.map((b) => b.name),
    blockedTrainingBots: blockedTraining.map((b) => b.name),
    hasSitemapDirective: /^\s*sitemap\s*:/im.test(text),
    crawlers: results,
  };
}

function extractRootDomain(rawUrl) {
  if (!rawUrl) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    for (const suffix of MULTI_TENANT_SUFFIXES) {
      if (host.endsWith(`.${suffix}`)) return host;
    }
    const parts = host.split(".");
    if (parts.length <= 2) return host;
    return parts.slice(-2).join(".");
  } catch {
    return "";
  }
}

function classifyEmail(rawEmail) {
  const clean = String(rawEmail || "").replace(/^mailto:/i, "").trim().toLowerCase();
  if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { email: "", quality: "invalid" };
  const [local, domain] = clean.split("@");
  if (DISPOSABLE_DOMAINS.has(domain)) return { email: clean, quality: "disposable" };
  if (ROLE_PREFIXES.has(local)) return { email: clean, quality: "role" };
  return { email: clean, quality: "business" };
}

function normalizePhone(rawPhone, defaultCountryCode = "+1") {
  const s = String(rawPhone || "").trim();
  if (!s) return "";
  const digits = s.replace(/\D/g, "");
  if (digits.length < 7) return s;
  if (s.startsWith("+")) return `+${digits}`;
  if (digits.length === 10) return `${defaultCountryCode}${digits}`;
  if (digits.length === 11 && digits.startsWith("1") && defaultCountryCode === "+1") return `+${digits}`;
  return `+${digits}`;
}

export function cleanAndDedupLeads(records = [], defaultCountryCode = "+1") {
  if (!Array.isArray(records) || records.length === 0) {
    return { ok: false, reason: "Provide a non-empty array of lead records to clean." };
  }
  const byKey = new Map();
  let duplicatesMerged = 0;

  for (const raw of records) {
    if (!raw || typeof raw !== "object") continue;
    const company = String(raw.company || raw.name || "").replace(/\s+/g, " ").trim();
    const website = String(raw.website || raw.url || "").trim().replace(/[?&](utm_[^&]+|fbclid=[^&]+|gclid=[^&]+)/gi, "").replace(/[?&]$/, "");
    const domain = extractRootDomain(website);
    const emailInfo = classifyEmail(raw.email);
    const phone = normalizePhone(raw.phone, defaultCountryCode);
    const key = domain || emailInfo.email || company.toLowerCase();
    if (!key) continue;

    const normalized = {
      company,
      website,
      _domain: domain,
      email: emailInfo.email,
      _emailQuality: emailInfo.quality,
      phone,
      city: String(raw.city || "").trim(),
    };

    if (byKey.has(key)) {
      duplicatesMerged++;
      const prev = byKey.get(key);
      for (const [k, v] of Object.entries(normalized)) {
        if (!prev[k] && v) prev[k] = v;
        if (k === "_emailQuality" && prev._emailQuality !== "business" && v === "business") {
          prev._emailQuality = v;
          prev.email = normalized.email;
        }
      }
    } else {
      byKey.set(key, normalized);
    }
  }

  const cleaned = [...byKey.values()];
  return {
    ok: true,
    inputCount: records.length,
    outputCount: cleaned.length,
    duplicatesMerged,
    disposableCount: cleaned.filter((r) => r._emailQuality === "disposable").length,
    roleEmailCount: cleaned.filter((r) => r._emailQuality === "role").length,
    businessEmailCount: cleaned.filter((r) => r._emailQuality === "business").length,
    records: cleaned,
  };
}

export function estimateCloudCost(toolId, volume) {
  const tool = CLOUD_CATALOG.find((t) => t.id === toolId);
  if (!tool) {
    return {
      ok: false,
      reason: `Unknown toolId "${toolId}". Valid IDs: ${CLOUD_CATALOG.map((t) => t.id).join(", ")}.`,
    };
  }
  const qty = Number(volume);
  if (!Number.isFinite(qty) || qty <= 0 || qty > 50_000_000) {
    return { ok: false, reason: "Volume must be a positive number up to 50,000,000." };
  }
  const units = qty / tool.unitSize;
  const dataforgeUsd = Math.round(units * tool.pricePerUnitUsd * 100) / 100;
  const incumbentLowUsd = Math.round(units * tool.incumbentLowUsd * 100) / 100;
  const incumbentHighUsd = Math.round(units * tool.incumbentHighUsd * 100) / 100;
  const savingsLowUsd = Math.round(Math.max(0, incumbentLowUsd - dataforgeUsd) * 100) / 100;
  const savingsHighUsd = Math.round(Math.max(0, incumbentHighUsd - dataforgeUsd) * 100) / 100;

  return {
    ok: true,
    toolId: tool.id,
    toolName: tool.name,
    volume: qty,
    unit: tool.unit,
    dataforgeUsd,
    incumbentRangeUsd: { low: incumbentLowUsd, high: incumbentHighUsd },
    estimatedSavingsUsd: { low: savingsLowUsd, high: savingsHighUsd },
    storeUrl: tool.url,
  };
}
