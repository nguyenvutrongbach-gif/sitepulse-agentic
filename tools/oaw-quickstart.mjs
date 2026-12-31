#!/usr/bin/env node
/**
 * SitePulse Open Agentic Web Community CLI (Zero-Dependency, MIT License)
 * Helps developers scaffold and pre-flight check Worldwide Agentic Web MVP sites.
 *
 * Usage:
 *   node tools/oaw-quickstart.mjs --check <siteDir>
 *   node tools/oaw-quickstart.mjs --init <outDir> --name "My App" --url "https://myapp.pages.dev" --network "my_agent"
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const SECRET_PATTERNS = [
  /sk-[A-Za-z0-9]{20,}/,
  /sk-or-v1-[A-Za-z0-9]{20,}/,
  /AIza[0-9A-Za-z_-]{30,}/,
  /apify_api_[A-Za-z0-9]{20,}/,
  /ghp_[A-Za-z0-9]{30,}/,
];

export function buildScaffoldFiles({
  siteName = "My Open Agentic Site",
  siteUrl = "https://example.pages.dev",
  network = "site_assistant",
  frontMan = "site_advisor",
  primaryColor = "#0f5c73",
  description = "Browser-native Open Agentic Website with deterministic local tools and public read-only action bridge.",
  tools = ["get_workspace_state", "run_diagnostic"],
} = {}) {
  const cleanUrl = String(siteUrl).replace(/\/+$/, "");
  const cleanNet = String(network).replace(/[^a-z0-9_]/gi, "_").toLowerCase() || "site_assistant";
  const cleanFront = String(frontMan).replace(/[^a-z0-9_]/gi, "_").toLowerCase() || "site_advisor";
  const cleanTools = Array.isArray(tools) && tools.length ? tools : ["get_workspace_state"];

  const agentManifest = {
    brand: siteName,
    networks: [
      {
        name: cleanNet,
        front_man: cleanFront,
        hocon: `./${cleanNet}.network.json`,
        description,
        tags: ["agentified-website", "open-agentic-web"],
        sample_queries: [
          "Summarize the current workspace state.",
          "What read-only actions are available on this page?",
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
      note: "Local multi-agent network with optional public read-only bridge.",
    },
    agent_mcp: {
      protocol: "nsdeploy-agent-mcp/v1",
      network: cleanNet,
      front_man: cleanFront,
      available: false,
      reason: "Static bundle; public MCP facade requires an application host.",
    },
    theme: { primary: primaryColor },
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
      agentTools: cleanTools,
    },
  };

  const wellKnownAgent = {
    protocol: "nsdeploy-agent/v1",
    manifest: `${cleanUrl}/agent-manifest.json`,
    network: cleanNet,
    front_man: cleanFront,
    bridge: `${cleanUrl}/bridge/action-bridge.html`,
  };

  const wellKnownDeploy = {
    protocol: "nsdeploy/v1",
    manifest: "/agent-manifest.json",
    mode: "static",
  };

  const agentMcp = {
    protocol: "nsdeploy-agent-mcp/v1",
    network: cleanNet,
    front_man: cleanFront,
    available: false,
    reason: "Static Open Agentic Website bundle.",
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

  return {
    "agent-manifest.json": JSON.stringify(agentManifest, null, 2) + "\n",
    ".well-known/nsdeploy-agent.json": JSON.stringify(wellKnownAgent, null, 2) + "\n",
    ".well-known/nsdeploy.json": JSON.stringify(wellKnownDeploy, null, 2) + "\n",
    "agent-mcp.json": JSON.stringify(agentMcp, null, 2) + "\n",
    "_headers": headers,
  };
}

export function initSite(outDir, opts = {}) {
  const files = buildScaffoldFiles(opts);
  const written = [];
  for (const [rel, content] of Object.entries(files)) {
    const dest = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content, "utf8");
    written.push(rel);
  }
  return { ok: true, outDir, written };
}

function walkFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

export function checkSiteDir(siteDir) {
  const checks = [];
  const add = (id, pass, detail) => checks.push({ id, pass: Boolean(pass), detail });

  const manifestPath = path.join(siteDir, "agent-manifest.json");
  let manifest = null;
  if (fs.existsSync(manifestPath)) {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      add("MANIFEST_VALID_JSON", true, "agent-manifest.json parsed cleanly");
    } catch (e) {
      add("MANIFEST_VALID_JSON", false, `Invalid JSON: ${e.message}`);
    }
  } else {
    add("MANIFEST_VALID_JSON", false, "Missing agent-manifest.json");
  }

  add(
    "MANIFEST_NETWORKS",
    Array.isArray(manifest?.networks) && manifest.networks.length > 0 && Boolean(manifest.networks[0].front_man),
    manifest?.networks?.[0] ? `Network '${manifest.networks[0].name}' -> front_man '${manifest.networks[0].front_man}'` : "Missing networks[0].front_man"
  );

  add(
    "MANIFEST_DIRECT_BYOK",
    manifest?.deployment?.direct_byok === true && manifest?.deployment?.browser_mock === false,
    "Static self-contained BYOK mode enabled (browser_mock=false)"
  );

  add(
    "MANIFEST_ACTIONS_DECLARED",
    Boolean(manifest?.actions?.module) && Array.isArray(manifest?.actions?.agentTools) && manifest.actions.agentTools.length > 0,
    `${manifest?.actions?.agentTools?.length || 0} agent tools declared`
  );

  add(
    "WELL_KNOWN_AGENT",
    fs.existsSync(path.join(siteDir, ".well-known", "nsdeploy-agent.json")),
    ".well-known/nsdeploy-agent.json present"
  );

  add(
    "WELL_KNOWN_DEPLOY",
    fs.existsSync(path.join(siteDir, ".well-known", "nsdeploy.json")),
    ".well-known/nsdeploy.json present"
  );

  add(
    "AGENT_MCP_DESCRIPTOR",
    fs.existsSync(path.join(siteDir, "agent-mcp.json")),
    "agent-mcp.json present"
  );

  add(
    "BRIDGE_PRESENT",
    fs.existsSync(path.join(siteDir, "bridge", "action-bridge.html")) && fs.existsSync(path.join(siteDir, "bridge", "bridge-actions.js")),
    "Public cross-site action bridge files present"
  );

  const headersPath = path.join(siteDir, "_headers");
  const headersRaw = fs.existsSync(headersPath) ? fs.readFileSync(headersPath, "utf8") : "";
  add(
    "HEADERS_CORS_AND_HSTS",
    /Access-Control-Allow-Origin:\s*\*/i.test(headersRaw) && /Strict-Transport-Security:/i.test(headersRaw),
    "CORS wildcard and HSTS configured in _headers"
  );

  add(
    "BRIDGE_FRAMING_ALLOWED",
    !/X-Frame-Options:\s*DENY/i.test(headersRaw) && (!/frame-ancestors\s+'none'/i.test(headersRaw) || /\/bridge\/[\s\S]*?frame-ancestors\s+\*/i.test(headersRaw)),
    "/bridge/* permits cross-origin framing without global X-Frame-Options: DENY conflict"
  );

  add(
    "OPEN_SOURCE_LICENSE",
    fs.existsSync(path.join(siteDir, "LICENSE")),
    "LICENSE file present in repository root"
  );

  // Secret scan across text assets
  const textExts = new Set([".html", ".js", ".mjs", ".json", ".css", ".md", ".txt", ".hocon"]);
  const leaked = [];
  if (fs.existsSync(siteDir)) {
    for (const file of walkFiles(siteDir)) {
      const ext = path.extname(file).toLowerCase();
      if (!textExts.has(ext) && path.basename(file) !== "_headers") continue;
      const rel = path.relative(siteDir, file);
      if (rel.startsWith("tools" + path.sep)) continue;
      const txt = fs.readFileSync(file, "utf8");
      for (const re of SECRET_PATTERNS) {
        if (re.test(txt)) {
          leaked.push(rel);
          break;
        }
      }
    }
  }
  add("ZERO_LEAKED_SECRETS", leaked.length === 0, leaked.length === 0 ? "0 hardcoded API keys or tokens detected" : `Suspicious tokens in: ${leaked.join(", ")}`);

  const passed = checks.filter((c) => c.pass).length;
  return { ok: passed === checks.length, passed, total: checks.length, checks };
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith("--")) {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) args[k.slice(2)] = true;
      else {
        args[k.slice(2)] = next;
        i++;
      }
    }
  }
  return args;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  if (args.init) {
    const outDir = path.resolve(typeof args.init === "string" ? args.init : "./oaw-starter");
    const tools = args.tools ? String(args.tools).split(",").map((s) => s.trim()).filter(Boolean) : undefined;
    const res = initSite(outDir, {
      siteName: args.name || "My Open Agentic Site",
      siteUrl: args.url || "https://example.pages.dev",
      network: args.network || "site_assistant",
      frontMan: args.frontman || "site_advisor",
      tools,
    });
    console.log(`Scaffolded ${res.written.length} Open Agentic Web files in ${res.outDir}:`);
    for (const f of res.written) console.log(`  - ${f}`);
  } else if (args.check) {
    const dir = path.resolve(typeof args.check === "string" ? args.check : ".");
    const report = checkSiteDir(dir);
    console.log(`SitePulse OAW Pre-Flight Check: ${report.passed}/${report.total} ${report.ok ? "PASS" : "FAIL"}`);
    for (const c of report.checks) {
      console.log(`  [${c.pass ? "PASS" : "FAIL"}] ${c.id}: ${c.detail}`);
    }
    process.exit(report.ok ? 0 : 1);
  } else {
    console.log("SitePulse Open Agentic Web Community CLI (MIT)");
    console.log("  --check <dir>   Run 12-point Open Agentic Web pre-flight verification");
    console.log("  --init <dir>    Scaffold agent-manifest.json, .well-known/*, agent-mcp.json & _headers");
  }
}
