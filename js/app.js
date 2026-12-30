// Page controller & single source of truth shared by both manual UI buttons and
// Open Agentic Web website_* tools (site-actions.js).
import {
  AI_CRAWLERS,
  CLOUD_CATALOG,
  PRESET_SNAPSHOTS,
  SERVICE_TIERS,
  auditHtmlSnapshot,
  cleanAndDedupLeads,
  estimateCloudCost,
  evaluateRobotsAiCrawlers,
} from "./audit-engine.js";

export class SitePulsePage {
  constructor() {
    this.version = 1;
    this.draft = {
      siteName: PRESET_SNAPSHOTS.broken_saas.siteName,
      url: PRESET_SNAPSHOTS.broken_saas.url,
      html: PRESET_SNAPSHOTS.broken_saas.html,
      robotsTxt: PRESET_SNAPSHOTS.broken_saas.robotsTxt,
      hasLlmsTxt: false,
      hasAgentManifest: false,
      hasHsts: false,
      hasCsp: false,
    };
    this.lastAudit = auditHtmlSnapshot(this.draft);
    this.lastRobots = evaluateRobotsAiCrawlers(this.draft.robotsTxt);
    this.lastLeadClean = null;
    this.dossiers = [
      {
        id: "SP-1001",
        createdAt: "2026-12-30",
        clientName: "DataForge Suite (Reference)",
        url: "https://dataforge-tools.pages.dev/",
        overall: 100,
        grade: "A",
        issuesTotal: 0,
        recommendedTier: "monthly-guard",
        status: "active",
        notes: "Verified live 100/100 Grade A across Technical, SEO, Accessibility, AI/GEO & OWASP Security.",
      },
    ];
    this.nextDossierSeq = 1002;
    this.mounted = false;
  }

  static siteCatalog() {
    return {
      siteName: "SitePulse Open Agentic Auditor",
      today: new Date().toISOString().slice(0, 10),
      capabilities: [
        "Deterministic HTML SEO, Core Web Vitals, Accessibility, AI/GEO & OWASP Security auditing",
        "20-AI-Crawler robots.txt policy simulator (ChatGPT, Claude, Perplexity, Google AI)",
        "B2B lead deduplication by root _domain, UTM stripping, E.164 phone & disposable email hygiene",
        "Pay-Per-Event vs incumbent cloud cost estimator across 5 DataForge Apify APIs",
        "Confirmation-gated Executive Audit Dossier creation and archiving",
      ],
      cannotDo: [
        "Fetch arbitrary third-party URLs blocked by browser CORS (use the cloud actor https://apify.com/b123bg/website-health-audit or paste HTML/robots.txt)",
        "Modify a visitor's production web server directly",
        "Process online payments or send external emails",
      ],
      cloudCatalog: CLOUD_CATALOG,
      serviceTiers: SERVICE_TIERS,
      presets: Object.keys(PRESET_SNAPSHOTS),
      aiCrawlersCount: AI_CRAWLERS.length,
      links: {
        standardsPage: "./standards.html",
        cloudAuditActor: "https://apify.com/b123bg/website-health-audit",
        apifyStoreProfile: "https://apify.com/b123bg",
        dataforgeSandbox: "https://dataforge-tools.pages.dev/",
        auditServicePage: "https://dataforge-tools.pages.dev/audit-service",
      },
    };
  }

  readState() {
    return {
      ...SitePulsePage.siteCatalog(),
      workspaceVersion: this.version,
      currentDraft: {
        siteName: this.draft.siteName,
        url: this.draft.url,
        hasLlmsTxt: this.draft.hasLlmsTxt,
        hasAgentManifest: this.draft.hasAgentManifest,
        hasHsts: this.draft.hasHsts,
        hasCsp: this.draft.hasCsp,
        htmlLength: this.draft.html.length,
      },
      lastAuditSummary: this.lastAudit && this.lastAudit.ok
        ? {
          url: this.lastAudit.url,
          overall: this.lastAudit.overall,
          grade: this.lastAudit.grade,
          categories: this.lastAudit.categories,
          issueCounts: this.lastAudit.issueCounts,
          topIssues: this.lastAudit.issues.slice(0, 6).map((i) => ({
            code: i.code,
            severity: i.severity,
            message: i.message,
          })),
        }
        : null,
      lastRobotsSummary: this.lastRobots && this.lastRobots.ok
        ? {
          searchAllowedCount: this.lastRobots.searchAllowedCount,
          searchBlockedCount: this.lastRobots.searchBlockedCount,
          blockedSearchBots: this.lastRobots.blockedSearchBots,
          trainingBlockedCount: this.lastRobots.trainingBlockedCount,
        }
        : null,
      dossiers: this.dossiers.map((d) => ({ ...d })),
    };
  }

  auditHtml(args) {
    return auditHtmlSnapshot(args);
  }

  checkAiCrawlers(robotsTxt) {
    return evaluateRobotsAiCrawlers(robotsTxt);
  }

  cleanLeads(records, defaultCountryCode = "+1") {
    const res = cleanAndDedupLeads(records, defaultCountryCode);
    if (res.ok) {
      this.lastLeadClean = res;
      this.renderLeadResult();
    }
    return res;
  }

  estimateCost(toolId, volume) {
    return estimateCloudCost(toolId, volume);
  }

  loadDraft(args = {}) {
    if (args.preset && Object.hasOwn(PRESET_SNAPSHOTS, args.preset)) {
      const p = PRESET_SNAPSHOTS[args.preset];
      this.draft = { ...p };
    } else {
      if (typeof args.siteName === "string" && args.siteName.trim()) this.draft.siteName = args.siteName.trim().slice(0, 100);
      if (typeof args.url === "string" && args.url.trim()) this.draft.url = args.url.trim().slice(0, 300);
      if (typeof args.html === "string" && args.html.trim()) this.draft.html = args.html;
      if (typeof args.robotsTxt === "string") this.draft.robotsTxt = args.robotsTxt;
      if (typeof args.hasLlmsTxt === "boolean") this.draft.hasLlmsTxt = args.hasLlmsTxt;
      if (typeof args.hasAgentManifest === "boolean") this.draft.hasAgentManifest = args.hasAgentManifest;
      if (typeof args.hasHsts === "boolean") this.draft.hasHsts = args.hasHsts;
      if (typeof args.hasCsp === "boolean") this.draft.hasCsp = args.hasCsp;
    }

    const audit = auditHtmlSnapshot(this.draft);
    if (!audit.ok) {
      return { ok: false, reason: audit.reason };
    }
    this.lastAudit = audit;
    this.lastRobots = evaluateRobotsAiCrawlers(this.draft.robotsTxt);
    this.version++;
    this.syncDom();
    return {
      ok: true,
      workspaceVersion: this.version,
      siteName: this.draft.siteName,
      url: audit.url,
      overall: audit.overall,
      grade: audit.grade,
      categories: audit.categories,
      issueCounts: audit.issueCounts,
      blockedSearchBots: this.lastRobots.blockedSearchBots,
    };
  }

  checkCommitDossier(args = {}) {
    const clientName = String(args.clientName || "").trim();
    const tierId = String(args.recommendedTier || "").trim();
    const expectedVersion = Number(args.workspaceVersion);

    if (!clientName) {
      return { ok: false, reason: "Client or project name (clientName) is required before committing a dossier." };
    }
    const tier = SERVICE_TIERS.find((t) => t.id === tierId);
    if (!tier) {
      return { ok: false, reason: `Invalid recommendedTier "${tierId}". Choose one of: ${SERVICE_TIERS.map((t) => t.id).join(", ")}.` };
    }
    if (!this.lastAudit || !this.lastAudit.ok) {
      return { ok: false, reason: "No valid audit is currently loaded in the workbench." };
    }
    if (!Number.isInteger(expectedVersion) || expectedVersion !== this.version) {
      return {
        ok: false,
        reason: `Workspace state changed (expected workspaceVersion ${this.version}, got ${args.workspaceVersion}). Read website_get_workspace_state again first.`,
      };
    }
    return {
      ok: true,
      preview: {
        clientName,
        url: this.lastAudit.url,
        overall: this.lastAudit.overall,
        grade: this.lastAudit.grade,
        issuesTotal: this.lastAudit.issueCounts.total,
        recommendedTier: tier.id,
        tierName: tier.name,
        tierPriceUsd: tier.priceUsd,
        notes: String(args.notes || "").trim().slice(0, 400),
      },
    };
  }

  commitDossier(args = {}) {
    const check = this.checkCommitDossier(args);
    if (!check.ok) return check;
    const id = `SP-${this.nextDossierSeq++}`;
    const entry = {
      id,
      createdAt: new Date().toISOString().slice(0, 10),
      clientName: check.preview.clientName,
      url: check.preview.url,
      overall: check.preview.overall,
      grade: check.preview.grade,
      issuesTotal: check.preview.issuesTotal,
      recommendedTier: check.preview.recommendedTier,
      status: "active",
      notes: check.preview.notes || `Audited ${check.preview.url} (${check.preview.overall}/100 Grade ${check.preview.grade}).`,
    };
    this.dossiers.unshift(entry);
    this.version++;
    this.syncDom();
    return { ok: true, workspaceVersion: this.version, dossier: { ...entry } };
  }

  checkArchiveDossier(dossierId) {
    const id = String(dossierId || "").trim().toUpperCase();
    if (!id) return { ok: false, reason: "Provide the dossier ID (such as SP-1001) to archive." };
    const found = this.dossiers.find((d) => d.id === id);
    if (!found) return { ok: false, reason: `No dossier found with ID ${id}.` };
    if (found.status === "archived") return { ok: false, reason: `Dossier ${id} is already archived.` };
    return { ok: true, dossier: { ...found } };
  }

  archiveDossier(dossierId) {
    const check = this.checkArchiveDossier(dossierId);
    if (!check.ok) return check;
    const target = this.dossiers.find((d) => d.id === check.dossier.id);
    target.status = "archived";
    this.version++;
    this.syncDom();
    return { ok: true, workspaceVersion: this.version, dossier: { ...target } };
  }

  mount() {
    if (typeof document === "undefined" || this.mounted) return;
    this.mounted = true;

    const byId = (id) => document.getElementById(id);

    // Preset buttons
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.loadDraft({ preset: btn.getAttribute("data-preset") });
      });
    });

    // Run audit button
    byId("btnRunAudit")?.addEventListener("click", () => {
      this.loadDraft({
        siteName: byId("inSiteName")?.value || this.draft.siteName,
        url: byId("inSiteUrl")?.value || this.draft.url,
        html: byId("inHtml")?.value || "",
        robotsTxt: byId("inRobots")?.value || "",
        hasLlmsTxt: Boolean(byId("chkLlms")?.checked),
        hasAgentManifest: Boolean(byId("chkManifest")?.checked),
        hasHsts: Boolean(byId("chkHsts")?.checked),
        hasCsp: Boolean(byId("chkCsp")?.checked),
      });
    });

    // Lead cleaner button
    byId("btnCleanLeads")?.addEventListener("click", () => {
      const box = byId("inLeadsJson");
      const out = byId("leadCleanSummary");
      if (!box || !out) return;
      try {
        const parsed = JSON.parse(box.value);
        const res = this.cleanLeads(parsed, "+1");
        if (!res.ok) out.textContent = res.reason;
      } catch (e) {
        out.textContent = `Invalid JSON: ${e.message}`;
      }
    });

    // Manual commit dossier button
    byId("btnCommitDossier")?.addEventListener("click", () => {
      const name = byId("inClientName")?.value || this.draft.siteName;
      const tier = byId("inTier")?.value || "done-for-you";
      const notes = byId("inNotes")?.value || "";
      const res = this.commitDossier({
        clientName: name,
        recommendedTier: tier,
        workspaceVersion: this.version,
        notes,
      });
      const msg = byId("dossierStatus");
      if (msg) {
        msg.textContent = res.ok
          ? `Committed dossier ${res.dossier.id} for ${res.dossier.clientName} (${res.dossier.overall}/100).`
          : `Could not commit: ${res.reason}`;
      }
    });

    // Tab switcher
    document.querySelectorAll(".wb-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-panel");
        document.querySelectorAll(".wb-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll(".wb-panel").forEach((p) => {
          p.classList.toggle("active", p.id === target);
        });
      });
    });

    this.syncDom();
  }

  syncDom() {
    if (typeof document === "undefined") return;
    const byId = (id) => document.getElementById(id);

    if (byId("inSiteName")) byId("inSiteName").value = this.draft.siteName;
    if (byId("inSiteUrl")) byId("inSiteUrl").value = this.draft.url;
    if (byId("inHtml")) byId("inHtml").value = this.draft.html;
    if (byId("inRobots")) byId("inRobots").value = this.draft.robotsTxt;
    if (byId("chkLlms")) byId("chkLlms").checked = this.draft.hasLlmsTxt;
    if (byId("chkManifest")) byId("chkManifest").checked = this.draft.hasAgentManifest;
    if (byId("chkHsts")) byId("chkHsts").checked = this.draft.hasHsts;
    if (byId("chkCsp")) byId("chkCsp").checked = this.draft.hasCsp;

    if (this.lastAudit && this.lastAudit.ok) {
      const a = this.lastAudit;
      if (byId("scoreOverall")) byId("scoreOverall").textContent = `${a.overall}/100`;
      if (byId("scoreGrade")) byId("scoreGrade").textContent = `Grade ${a.grade}`;
      const catsEl = byId("scoreCats");
      if (catsEl) {
        catsEl.replaceChildren();
        for (const [k, v] of Object.entries(a.categories)) {
          const chip = document.createElement("div");
          chip.className = "score-chip";
          const valEl = document.createElement("strong");
          valEl.textContent = `${v}`;
          const lblEl = document.createElement("span");
          lblEl.textContent = k.toUpperCase();
          chip.append(valEl, lblEl);
          catsEl.append(chip);
        }
      }
      const listEl = byId("issuesList");
      if (listEl) {
        listEl.replaceChildren();
        if (a.issues.length === 0) {
          const li = document.createElement("li");
          li.className = "issue-ok";
          li.textContent = "Zero issues detected — ready for AI search & Open Agentic Web.";
          listEl.append(li);
        } else {
          for (const iss of a.issues) {
            const li = document.createElement("li");
            li.className = `issue-item sev-${iss.severity}`;
            const tag = document.createElement("span");
            tag.className = "sev-tag";
            tag.textContent = iss.severity.toUpperCase();
            const txt = document.createElement("span");
            txt.textContent = ` ${iss.code}: ${iss.message} — ${iss.recommendation}`;
            li.append(tag, txt);
            listEl.append(li);
          }
        }
      }
      if (byId("outLlms")) byId("outLlms").textContent = a.generatedLlmsTxt;
      if (byId("outHeaders")) byId("outHeaders").textContent = a.generatedHeaders;
    }

    if (this.lastRobots && this.lastRobots.ok) {
      const r = this.lastRobots;
      if (byId("botsSummary")) {
        byId("botsSummary").textContent = `AI Search Bots Allowed: ${r.searchAllowedCount}/${r.searchAllowedCount + r.searchBlockedCount} · AI Training Bots Allowed: ${r.trainingAllowedCount}/${r.trainingAllowedCount + r.trainingBlockedCount}`;
      }
      const tbody = byId("botsTableBody");
      if (tbody) {
        tbody.replaceChildren();
        for (const c of r.crawlers) {
          const tr = document.createElement("tr");
          for (const cellText of [c.name, c.owner, c.category.toUpperCase(), c.status.toUpperCase(), c.ruleSource]) {
            const td = document.createElement("td");
            td.textContent = cellText;
            if (cellText === "BLOCKED") td.className = "bot-blocked";
            if (cellText === "ALLOWED") td.className = "bot-allowed";
            tr.append(td);
          }
          tbody.append(tr);
        }
      }
    }

    const dBody = byId("dossiersBody");
    if (dBody) {
      dBody.replaceChildren();
      for (const d of this.dossiers) {
        const tr = document.createElement("tr");
        for (const val of [d.id, d.clientName, d.url, `${d.overall}/100 (${d.grade})`, d.recommendedTier, d.status]) {
          const td = document.createElement("td");
          td.textContent = val;
          tr.append(td);
        }
        const actTd = document.createElement("td");
        if (d.status === "active") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn-mini";
          btn.textContent = "Archive";
          btn.addEventListener("click", () => this.archiveDossier(d.id));
          actTd.append(btn);
        } else {
          actTd.textContent = "Archived";
        }
        tr.append(actTd);
        dBody.append(tr);
      }
    }
  }

  renderLeadResult() {
    if (typeof document === "undefined" || !this.lastLeadClean) return;
    const sum = document.getElementById("leadCleanSummary");
    const pre = document.getElementById("leadCleanOut");
    const r = this.lastLeadClean;
    if (sum) {
      sum.textContent = `Input: ${r.inputCount} → Unique: ${r.outputCount} (Merged: ${r.duplicatesMerged}, Business emails: ${r.businessEmailCount}, Role: ${r.roleEmailCount}, Disposable flagged: ${r.disposableCount})`;
    }
    if (pre) {
      pre.textContent = JSON.stringify(r.records, null, 2);
    }
  }
}

export class App {
  static page = new SitePulsePage();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => App.page.mount());
  } else {
    App.page.mount();
  }
}
