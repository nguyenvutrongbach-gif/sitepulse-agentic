// Registers SitePulse website operations with the Open Agentic Web browser runtime.
// Every action wraps App.page (single source of truth shared with the manual UI).
import { App } from "./js/app.js";
import { CLOUD_CATALOG, PRESET_SNAPSHOTS, SERVICE_TIERS } from "./js/audit-engine.js";
import { StandardsReader } from "./js/standards-reader.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getWorkspaceStateAction());
    actions.register(SiteActions.getAuditStandardsAction());
    actions.register(SiteActions.auditHtmlSnapshotAction());
    actions.register(SiteActions.checkAiCrawlersAction());
    actions.register(SiteActions.cleanLeadListAction());
    actions.register(SiteActions.estimateCloudCostAction());
    actions.register(SiteActions.loadAuditDraftAction());
    actions.register(SiteActions.commitAuditDossierAction());
    actions.register(SiteActions.archiveDossierAction());
  }

  static getWorkspaceStateAction() {
    return {
      name: "get_workspace_state",
      description: "Read the live SitePulse workspace state: current draft URL and flags, latest HTML audit score and top issues, latest 20-AI-crawler check, committed dossiers list, workspaceVersion, cloud API catalog, service tiers, and what this site cannot do. Call again when state may have changed.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.readState(),
    };
  }

  static getAuditStandardsAction() {
    return {
      name: "get_audit_standards",
      description: "Read standards.html: the 5-dimension scoring rubric (Technical, SEO, Accessibility, AI/GEO, Security), the 20 AI crawler registry, and the 5 Iron Locks agent governance rules.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => StandardsReader.read(),
    };
  }

  static auditHtmlSnapshotAction() {
    return {
      name: "audit_html_snapshot",
      description: "Run a deterministic SEO, Core Web Vitals HTML, Accessibility, AI/GEO, and Security audit on a provided HTML document without modifying the workbench. Returns 0-100 category scores, prioritized issues, and ready-to-deploy /llms.txt and _headers snippets.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["html"],
        properties: {
          url: { type: "string", maxLength: 300, description: "Website URL associated with the HTML." },
          html: { type: "string", minLength: 10, maxLength: 200000, description: "Raw HTML source code to audit." },
          hasLlmsTxt: { type: "boolean", description: "Whether the site publishes /llms.txt." },
          hasAgentManifest: { type: "boolean", description: "Whether the site publishes /agent-manifest.json." },
          hasHsts: { type: "boolean", description: "Whether Strict-Transport-Security is enabled." },
          hasCsp: { type: "boolean", description: "Whether Content-Security-Policy is enabled." },
        },
      },
      execute: (args) => App.page.auditHtml(args),
    };
  }

  static checkAiCrawlersAction() {
    return {
      name: "check_ai_crawlers",
      description: "Evaluate a robots.txt file against 20 major AI search and training crawlers (OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, and 12 others). Changes nothing on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["robotsTxt"],
        properties: {
          robotsTxt: { type: "string", maxLength: 50000, description: "Raw robots.txt content to evaluate." },
        },
      },
      execute: (args) => App.page.checkAiCrawlers(args.robotsTxt),
    };
  }

  static cleanLeadListAction() {
    return {
      name: "clean_lead_list",
      description: "Clean and deduplicate an array of B2B lead records by root _domain (preserving multi-tenant domains like pages.dev/myshopify.com), strip UTM parameters, normalize phone numbers to E.164, and classify business, role, and disposable emails.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["records"],
        properties: {
          records: {
            type: "array",
            minItems: 1,
            maxItems: 500,
            description: "Array of lead objects with optional company, website, email, phone, and city fields.",
            items: {
              type: "object",
              properties: {
                company: { type: "string" },
                website: { type: "string" },
                email: { type: "string" },
                phone: { type: "string" },
                city: { type: "string" },
              },
            },
          },
          defaultCountryCode: { type: "string", maxLength: 6, description: "Default phone country prefix such as +1 or +84." },
        },
      },
      execute: (args) => App.page.cleanLeads(args.records, args.defaultCountryCode || "+1"),
    };
  }

  static estimateCloudCostAction() {
    return {
      name: "estimate_cloud_cost",
      description: "Calculate exact Pay-Per-Event cloud cost and savings vs store incumbents for one of the 5 DataForge Apify APIs.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["toolId", "volume"],
        properties: {
          toolId: {
            type: "string",
            enum: CLOUD_CATALOG.map((t) => t.id),
            description: "Cloud API id from website_get_workspace_state.",
          },
          volume: {
            type: "integer",
            minimum: 1,
            maximum: 50000000,
            description: "Number of rows, sites, jobs, or pages to process.",
          },
        },
      },
      execute: (args) => App.page.estimateCost(args.toolId, args.volume),
    };
  }

  static loadAuditDraftAction() {
    return {
      name: "load_audit_draft",
      description: "Load either a built-in preset ('broken_saas' or 'ai_ready') or custom HTML/robots.txt values into the live interactive workbench on the page so the visitor can inspect the scores, issues, and generated /llms.txt and _headers files. Reversible write.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          preset: { type: "string", enum: Object.keys(PRESET_SNAPSHOTS), description: "Optional built-in preset to load." },
          siteName: { type: "string", maxLength: 100, description: "Display label for the audited site." },
          url: { type: "string", maxLength: 300, description: "Website URL." },
          html: { type: "string", maxLength: 200000, description: "HTML source to load into the workbench." },
          robotsTxt: { type: "string", maxLength: 50000, description: "robots.txt content to load." },
          hasLlmsTxt: { type: "boolean" },
          hasAgentManifest: { type: "boolean" },
          hasHsts: { type: "boolean" },
          hasCsp: { type: "boolean" },
        },
      },
      execute: (args) => App.page.loadDraft(args),
    };
  }

  static commitAuditDossierAction() {
    return {
      name: "commit_audit_dossier",
      description: "Commit the currently loaded workbench audit into the permanent Dossiers ledger with a stamped ID (SP-XXXX) and recommended remediation tier. Read website_get_workspace_state first to pass the current workspaceVersion. The browser asks the visitor to confirm before committing.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["clientName", "recommendedTier", "workspaceVersion"],
        properties: {
          clientName: { type: "string", minLength: 1, maxLength: 100, description: "Client or site label to stamp on the dossier." },
          recommendedTier: {
            type: "string",
            enum: SERVICE_TIERS.map((t) => t.id),
            description: "Service package id from website_get_workspace_state.",
          },
          workspaceVersion: {
            type: "integer",
            minimum: 1,
            description: "Current workspaceVersion from website_get_workspace_state in this turn.",
          },
          notes: { type: "string", maxLength: 400, description: "Optional executive notes for the dossier." },
        },
      },
      execute: (args) => App.page.commitDossier(args),
    };
  }

  static archiveDossierAction() {
    return {
      name: "archive_dossier",
      description: "Archive an active audit dossier by its SP-XXXX ID. The browser asks the visitor to confirm before archiving.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["dossierId"],
        properties: {
          dossierId: { type: "string", minLength: 3, maxLength: 20, description: "Dossier ID such as SP-1001." },
        },
      },
      execute: (args) => App.page.archiveDossier(args.dossierId),
    };
  }
}

export const registerActions = SiteActions.registerActions;
