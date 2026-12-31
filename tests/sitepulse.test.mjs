import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { App } from "../js/app.js";
import { registerActions as registerSiteActions } from "../site-actions.js";
import { registerActions as registerBridgeActions } from "../bridge/bridge-actions.js";
import { AssistantMount } from "../site.js";
import { buildScaffoldFiles, checkSiteDir, initSite } from "../tools/oaw-quickstart.mjs";

function collectActions(registerFn) {
  const map = new Map();
  registerFn({ register: (def) => map.set(def.name, def) });
  return map;
}

describe("SitePulse Open Agentic Website actions & governance", () => {
  it("registers all 9 website actions with accurate read/write/irreversible effects", () => {
    const actions = collectActions(registerSiteActions);
    assert.equal(actions.size, 9);
    assert.equal(actions.get("get_workspace_state").effect, "read");
    assert.equal(actions.get("get_audit_standards").effect, "read");
    assert.equal(actions.get("audit_html_snapshot").effect, "read");
    assert.equal(actions.get("check_ai_crawlers").effect, "read");
    assert.equal(actions.get("clean_lead_list").effect, "read");
    assert.equal(actions.get("estimate_cloud_cost").effect, "read");
    assert.equal(actions.get("load_audit_draft").effect, "write");
    assert.equal(actions.get("commit_audit_dossier").effect, "irreversible");
    assert.equal(actions.get("archive_dossier").effect, "irreversible");
  });

  it("shares 5 public read-only bridge actions with callerOrigins ['*']", () => {
    const bridge = collectActions(registerBridgeActions);
    assert.equal(bridge.size, 5);
    for (const def of bridge.values()) {
      assert.equal(def.effect, "read");
      assert.equal(def.availability, "bridge");
      assert.deepEqual(def.callerOrigins, ["*"]);
    }
  });

  it("runs deterministic HTML GEO/SEO audit, 20-AI-crawler check, lead cleaner & cost estimator", () => {
    const actions = collectActions(registerSiteActions);
    const broken = actions.get("audit_html_snapshot").execute({
      url: "https://broken.example/",
      html: "<html><head><title>Hi</title><script src='/a.js'></script></head><body><img src='/x.png'></body></html>",
      hasLlmsTxt: false,
      hasHsts: false,
      hasCsp: false,
    });
    assert.equal(broken.ok, true);
    assert.ok(broken.overall < 70);
    assert.ok(broken.issues.some((i) => i.code === "LLMS_TXT_MISSING"));

    const bots = actions.get("check_ai_crawlers").execute({
      robotsTxt: "User-agent: *\nAllow: /\nUser-agent: PerplexityBot\nDisallow: /",
    });
    assert.equal(bots.ok, true);
    assert.equal(bots.totalBotsChecked, 20);
    assert.deepEqual(bots.blockedSearchBots, ["PerplexityBot"]);

    const leads = actions.get("clean_lead_list").execute({
      records: [
        { company: "Acme", website: "https://www.acme.io/?utm_source=ads", phone: "(415) 555-0100" },
        { company: "Acme LLC", website: "https://acme.io/about", email: "founder@acme.io" },
        { company: "Temp", website: "https://demo.pages.dev", email: "x@mailinator.com" },
      ],
    });
    assert.equal(leads.ok, true);
    assert.equal(leads.outputCount, 2);
    assert.equal(leads.duplicatesMerged, 1);
    assert.equal(leads.disposableCount, 1);

    const cost = actions.get("estimate_cloud_cost").execute({ toolId: "website-health-audit", volume: 50000 });
    assert.equal(cost.ok, true);
    assert.equal(cost.dataforgeUsd, 125);
    assert.ok(cost.estimatedSavingsUsd.low >= 75);
  });

  it("enforces workspaceVersion pre-check and human-readable confirmation dialogs on irreversible actions", () => {
    const actions = collectActions(registerSiteActions);
    const state = actions.get("get_workspace_state").execute();

    // Wrong version refused before dialog opens
    const staleReview = AssistantMount.reviewDetails("commit_audit_dossier", {
      clientName: "Acme Corp",
      recommendedTier: "done-for-you",
      workspaceVersion: 9999,
    });
    assert.ok(staleReview.refusal && staleReview.refusal.includes("Workspace state changed"));

    // Valid version produces readable confirmation details
    const okReview = AssistantMount.reviewDetails("commit_audit_dossier", {
      clientName: "Acme Corp",
      recommendedTier: "done-for-you",
      workspaceVersion: state.workspaceVersion,
    });
    assert.equal(okReview.Client, "Acme Corp");
    assert.ok(okReview["Recommended Package"].includes("$499"));

    // Commit and archive round-trip
    const committed = actions.get("commit_audit_dossier").execute({
      clientName: "Acme Corp",
      recommendedTier: "done-for-you",
      workspaceVersion: state.workspaceVersion,
      notes: "Fix missing llms.txt",
    });
    assert.equal(committed.ok, true);
    assert.match(committed.dossier.id, /^SP-\d+$/);

    const archived = actions.get("archive_dossier").execute({ dossierId: committed.dossier.id });
    assert.equal(archived.ok, true);
    assert.equal(archived.dossier.status, "archived");
  });

  it("passes 12/12 community OAW CLI pre-flight check on SitePulse and scaffolds valid bundles", () => {
    const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    const report = checkSiteDir(repoRoot);
    assert.equal(report.ok, true, JSON.stringify(report.checks.filter((c) => !c.pass)));
    assert.equal(report.passed, 12);

    const files = buildScaffoldFiles({ siteName: "Demo", siteUrl: "https://demo.pages.dev", network: "demo_net" });
    assert.ok(files["agent-manifest.json"].includes("demo_net"));
    assert.ok(files["_headers"].includes("frame-ancestors *"));

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "oaw-scaffold-"));
    try {
      const res = initSite(tmpDir, { siteName: "Demo", siteUrl: "https://demo.pages.dev", network: "demo_net" });
      assert.equal(res.written.length, 5);
      assert.equal(fs.existsSync(path.join(tmpDir, ".well-known", "nsdeploy-agent.json")), true);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
