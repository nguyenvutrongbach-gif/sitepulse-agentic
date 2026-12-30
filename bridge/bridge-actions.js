// Public read-only building blocks shared with ANY other Open Agentic Website via
// the hidden-frame action bridge. Returns only public catalog facts and deterministic
// computations on caller-supplied HTML / robots.txt / volume inputs (zero private state).
import {
  CLOUD_CATALOG,
  auditHtmlSnapshot,
  estimateCloudCost,
  evaluateRobotsAiCrawlers,
} from "../js/audit-engine.js";
import { SitePulsePage } from "../js/app.js";
import { StandardsReader } from "../js/standards-reader.js";

class BridgeActions {
  // Public stateless reads — safe to share across the entire Open Agentic Web.
  static CALLERS = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.getWorkspaceStateAction());
    actions.register(BridgeActions.getAuditStandardsAction());
    actions.register(BridgeActions.auditHtmlSnapshotAction());
    actions.register(BridgeActions.checkAiCrawlersAction());
    actions.register(BridgeActions.estimateCloudCostAction());
  }

  static getWorkspaceStateAction() {
    return {
      name: "get_workspace_state",
      description: "Read SitePulse public catalog, service tiers, capabilities, and links.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => SitePulsePage.siteCatalog(),
    };
  }

  static getAuditStandardsAction() {
    return {
      name: "get_audit_standards",
      description: "Read SitePulse published audit rubric, 20 AI crawler list, and 5 Iron Locks governance rules from standards.html.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => StandardsReader.read(),
    };
  }

  static auditHtmlSnapshotAction() {
    return {
      name: "audit_html_snapshot",
      description: "Audit any HTML snippet for Technical SEO, Core Web Vitals signals, Accessibility, AI/GEO readiness, and OWASP security headers.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["html"],
        properties: {
          url: { type: "string", maxLength: 300 },
          html: { type: "string", minLength: 10, maxLength: 200000 },
          hasLlmsTxt: { type: "boolean" },
          hasAgentManifest: { type: "boolean" },
          hasHsts: { type: "boolean" },
          hasCsp: { type: "boolean" },
        },
      },
      execute: (args) => auditHtmlSnapshot(args),
    };
  }

  static checkAiCrawlersAction() {
    return {
      name: "check_ai_crawlers",
      description: "Evaluate a robots.txt policy against 20 major AI search and training crawlers.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["robotsTxt"],
        properties: {
          robotsTxt: { type: "string", maxLength: 50000 },
        },
      },
      execute: (args) => evaluateRobotsAiCrawlers(args.robotsTxt),
    };
  }

  static estimateCloudCostAction() {
    return {
      name: "estimate_cloud_cost",
      description: "Estimate Pay-Per-Event cloud cost and savings vs incumbents for DataForge Apify APIs.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["toolId", "volume"],
        properties: {
          toolId: { type: "string", enum: CLOUD_CATALOG.map((t) => t.id) },
          volume: { type: "integer", minimum: 1, maximum: 50000000 },
        },
      },
      execute: (args) => estimateCloudCost(args.toolId, args.volume),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
