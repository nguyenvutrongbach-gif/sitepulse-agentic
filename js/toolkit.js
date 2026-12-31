/**
 * SitePulse Community OAW Toolkit — Interactive Browser Module
 * Zero external dependencies, works 100% offline/client-side without any API key.
 */

function generateBundle({ siteName, siteUrl, network, frontMan, description, toolsList }) {
  const cleanUrl = (siteUrl || "https://example.pages.dev").trim().replace(/\/+$/, "");
  const cleanNet = (network || "site_assistant").trim().replace(/[^a-z0-9_]/gi, "_").toLowerCase() || "site_assistant";
  const cleanFront = (frontMan || "site_advisor").trim().replace(/[^a-z0-9_]/gi, "_").toLowerCase() || "site_advisor";
  const tools = (toolsList || "get_workspace_state, run_diagnostic")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const manifest = {
    brand: siteName.trim() || "My Open Agentic Website",
    networks: [
      {
        name: cleanNet,
        front_man: cleanFront,
        hocon: `./${cleanNet}.network.json`,
        description: description.trim() || "Browser-native Open Agentic Website with grounded local tools.",
        tags: ["agentified-website", "open-agentic-web"],
        sample_queries: [
          "Summarize the current workspace state.",
          "Which tools are exposed by this Open Agentic Website?",
        ],
      },
    ],
    llm_router: {
      base_url: "https://api.otari.ai/api/v1",
      mock: false,
      byok_router: "https://api.otari.ai/api/v1",
    },
    allowed_peers: [],
    peer_policy: {
      mode: "closed",
      deny_origins: [],
      note: "Local multi-agent network with public read-only action bridge.",
    },
    agent_mcp: {
      protocol: "nsdeploy-agent-mcp/v1",
      network: cleanNet,
      front_man: cleanFront,
      available: false,
      reason: "Static bundle; public MCP facade requires an application host.",
    },
    theme: { primary: "#0f5c73" },
    linking: {
      protocol: "nsdeploy-link/v1",
      exports: [
        {
          network: cleanNet,
          front_man: cleanFront,
          aliases: [cleanNet, cleanFront],
          url: cleanNet,
        },
      ],
      imports: [],
      link_updates: { mode: "browser-local" },
    },
    deployment: {
      mode: "static",
      self_contained_runtime: true,
      browser_mock: false,
      direct_byok: true,
      direct_mcp_requires_cors: true,
      public_mcp_facade: false,
    },
    actions: {
      version: 1,
      module: "./site-actions.js",
      bridge: "./bridge/action-bridge.html",
      agentTools: tools.length ? tools : ["get_workspace_state"],
    },
  };

  const wellKnown = {
    protocol: "nsdeploy-agent/v1",
    manifest: `${cleanUrl}/agent-manifest.json`,
    network: cleanNet,
    front_man: cleanFront,
    bridge: `${cleanUrl}/bridge/action-bridge.html`,
  };

  const headers = `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET, HEAD, OPTIONS
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self'

/bridge/*
  Access-Control-Allow-Origin: *
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors *
`;

  const bridgeSnippet = `// Reuse SitePulse's public read-only audit bridge from any Open Agentic Website
import { createRemoteActionTransport } from "./runtime/action-transport.js";

const sitepulseBridge = createRemoteActionTransport({
  bridgeUrl: "https://sitepulse-agentic.pages.dev/bridge/action-bridge.html",
});

// 1. Evaluate 20 AI search & training crawlers against any robots.txt
const botReport = await sitepulseBridge.invoke("check_ai_crawlers", {
  robotsTxt: "User-agent: *\\nAllow: /\\nUser-agent: PerplexityBot\\nDisallow: /",
});
console.log("Blocked AI Search Bots:", botReport.blockedSearchBots);

// 2. Run 5-dimension HTML SEO, CWV, Accessibility, OWASP & GEO audit in-browser
const audit = await sitepulseBridge.invoke("audit_html_snapshot", {
  url: "${cleanUrl}/",
  html: document.documentElement.outerHTML,
  hasLlmsTxt: true,
  hasHsts: true,
  hasCsp: true,
});
console.log("Score:", audit.overall, audit.grade);`;

  return {
    manifestText: JSON.stringify(manifest, null, 2),
    wellKnownText: JSON.stringify(wellKnown, null, 2),
    headersText: headers,
    bridgeSnippet,
  };
}

function validateManifestAndHeaders(manifestRaw, headersRaw) {
  const results = [];
  const add = (label, pass, detail) => results.push({ label, pass: Boolean(pass), detail });

  let parsed = null;
  try {
    parsed = JSON.parse(manifestRaw);
    add("Valid JSON Syntax", true, "agent-manifest.json parses cleanly.");
  } catch (err) {
    add("Valid JSON Syntax", false, `JSON parse error: ${err.message}`);
  }

  add(
    "Front-Man Network Declared",
    Boolean(parsed?.networks?.[0]?.name && parsed?.networks?.[0]?.front_man),
    parsed?.networks?.[0] ? `Network ${parsed.networks[0].name} -> ${parsed.networks[0].front_man}` : "Missing networks[0].name or front_man."
  );

  add(
    "Zero Mock / Real BYOK Mode",
    parsed?.deployment?.direct_byok === true && parsed?.deployment?.browser_mock === false,
    "deployment.direct_byok=true and browser_mock=false required for Stage 1."
  );

  add(
    "Actions & Bridge Paths",
    Boolean(parsed?.actions?.module && parsed?.actions?.bridge && Array.isArray(parsed?.actions?.agentTools) && parsed.actions.agentTools.length > 0),
    `${parsed?.actions?.agentTools?.length || 0} agent tools declared with action bridge.`
  );

  add(
    "CORS Wildcard on Static Assets",
    /Access-Control-Allow-Origin:\s*\*/i.test(headersRaw),
    "Peer agents require Access-Control-Allow-Origin: * to fetch manifests."
  );

  add(
    "HSTS & Nosniff OWASP Security",
    /Strict-Transport-Security:/i.test(headersRaw) && /X-Content-Type-Options:\s*nosniff/i.test(headersRaw),
    "Strict-Transport-Security and X-Content-Type-Options present."
  );

  add(
    "Bridge Cross-Origin Framing Safe",
    !/X-Frame-Options:\s*DENY/i.test(headersRaw) && (!/frame-ancestors\s+'none'/i.test(headersRaw) || /\/bridge\/[\s\S]*?frame-ancestors\s+\*/i.test(headersRaw)),
    "Avoid global X-Frame-Options: DENY; keep /bridge/* frameable across origins."
  );

  const secretLeak = /(sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|apify_api_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,})/.test(manifestRaw + "\n" + headersRaw);
  add("Zero Hardcoded Secrets", !secretLeak, secretLeak ? "Potential API key detected! Remove immediately." : "No leaked API keys detected.");

  return results;
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function wireCopyButton(btnId, sourceId) {
  const btn = document.getElementById(btnId);
  const src = document.getElementById(sourceId);
  if (!btn || !src) return;
  btn.addEventListener("click", async () => {
    const text = src.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const prev = btn.textContent;
    btn.textContent = "Copied ✓";
    setTimeout(() => { btn.textContent = prev; }, 1400);
  });
}

function initToolkitUI() {
  const formInputs = {
    siteName: document.getElementById("tkSiteName"),
    siteUrl: document.getElementById("tkSiteUrl"),
    network: document.getElementById("tkNetwork"),
    frontMan: document.getElementById("tkFrontMan"),
    description: document.getElementById("tkDesc"),
    toolsList: document.getElementById("tkTools"),
  };

  const outManifest = document.getElementById("outTkManifest");
  const outWellKnown = document.getElementById("outTkWellKnown");
  const outHeaders = document.getElementById("outTkHeaders");
  const outSnippet = document.getElementById("outTkBridgeSnippet");

  const valManifest = document.getElementById("valManifestIn");
  const valHeaders = document.getElementById("valHeadersIn");
  const valList = document.getElementById("valResults");
  const valSummary = document.getElementById("valSummary");

  function refreshGenerated() {
    const bundle = generateBundle({
      siteName: formInputs.siteName.value,
      siteUrl: formInputs.siteUrl.value,
      network: formInputs.network.value,
      frontMan: formInputs.frontMan.value,
      description: formInputs.description.value,
      toolsList: formInputs.toolsList.value,
    });
    outManifest.textContent = bundle.manifestText;
    outWellKnown.textContent = bundle.wellKnownText;
    outHeaders.textContent = bundle.headersText;
    outSnippet.textContent = bundle.bridgeSnippet;
  }

  function runValidation() {
    const checks = validateManifestAndHeaders(valManifest.value, valHeaders.value);
    const passed = checks.filter((c) => c.pass).length;
    valSummary.textContent = `Pre-Flight Score: ${passed}/${checks.length} checks passing`;
    valSummary.style.color = passed === checks.length ? "#0b7a4b" : "#b42318";
    valList.innerHTML = "";
    for (const c of checks) {
      const li = document.createElement("li");
      li.className = "issue-item";
      const badge = document.createElement("span");
      badge.className = c.pass ? "sev sev-ok" : "sev sev-crit";
      badge.textContent = c.pass ? "PASS" : "FAIL";
      const body = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = c.label + ": ";
      body.appendChild(strong);
      body.appendChild(document.createTextNode(c.detail));
      li.appendChild(badge);
      li.appendChild(body);
      valList.appendChild(li);
    }
  }

  document.getElementById("btnGenBundle")?.addEventListener("click", refreshGenerated);
  document.getElementById("btnLoadToValidator")?.addEventListener("click", () => {
    valManifest.value = outManifest.textContent;
    valHeaders.value = outHeaders.textContent;
    runValidation();
    document.getElementById("validator-section")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("btnRunPreFlight")?.addEventListener("click", runValidation);

  document.getElementById("btnDlManifest")?.addEventListener("click", () => downloadText("agent-manifest.json", outManifest.textContent));
  document.getElementById("btnDlWellKnown")?.addEventListener("click", () => downloadText("nsdeploy-agent.json", outWellKnown.textContent));
  document.getElementById("btnDlHeaders")?.addEventListener("click", () => downloadText("_headers", outHeaders.textContent));

  wireCopyButton("btnCpManifest", "outTkManifest");
  wireCopyButton("btnCpWellKnown", "outTkWellKnown");
  wireCopyButton("btnCpHeaders", "outTkHeaders");
  wireCopyButton("btnCpSnippet", "outTkBridgeSnippet");

  refreshGenerated();
  valManifest.value = outManifest.textContent;
  valHeaders.value = outHeaders.textContent;
  runValidation();
}

document.addEventListener("DOMContentLoaded", initToolkitUI);
