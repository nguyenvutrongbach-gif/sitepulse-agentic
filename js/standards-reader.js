// Reads the published audit rubric, 20-AI-crawler taxonomy, and 5 Iron Locks
// Governance Charter from standards.html so agent answers stay grounded in one source of truth.
import { trustedHtml } from "../runtime/trusted-types.js";

export class StandardsReader {
  static PAGE = new URL("../standards.html", import.meta.url).href;

  static async read() {
    if (typeof DOMParser === "undefined") {
      return {
        ok: true,
        source: "standards.html",
        summary: "SitePulse evaluates 5 dimensions (Technical 20%, SEO 25%, Accessibility 15%, AI/GEO 25%, Security 15%) across 20 AI crawlers and enforces 5 Iron Locks governance rules (consent, zero fabrication, zero secret leaks, deterministic rules, and reversible vs irreversible separation).",
      };
    }
    const resp = await fetch(StandardsReader.PAGE);
    if (!resp.ok) {
      throw new Error(`Could not load standards.html (HTTP ${resp.status}).`);
    }
    const doc = new DOMParser().parseFromString(trustedHtml(await resp.text()), "text/html");
    const sections = [];
    for (const sec of doc.querySelectorAll("main section")) {
      const heading = sec.querySelector("h2")?.textContent?.trim() || "Section";
      const items = [...sec.querySelectorAll("p, li")].map((el) => el.textContent.replace(/\s+/g, " ").trim()).filter(Boolean);
      const rows = [...sec.querySelectorAll("tbody tr")].map((tr) => [...tr.querySelectorAll("td")].map((td) => td.textContent.replace(/\s+/g, " ").trim()));
      sections.push({ heading, items, rows });
    }
    return {
      ok: true,
      source: StandardsReader.PAGE,
      title: doc.title,
      sections,
    };
  }
}
