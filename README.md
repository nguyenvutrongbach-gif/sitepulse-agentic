# SitePulse — Open Agentic Website for SEO, OWASP Security & AI Search (GEO)

**Live Demo:** https://sitepulse-agentic.pages.dev/  
**Open Agentic Network URL:** https://sitepulse-agentic.pages.dev/sitepulse_auditor  
**Manifest:** https://sitepulse-agentic.pages.dev/agent-manifest.json  

SitePulse is a static, browser-native **Open Agentic Website** built on the [Worldwide Agentic Web MVP Specification](https://github.com/cognizant-ai-labs/agentic-web). It helps developers, SEO agencies, and business owners verify whether a site is discoverable by AI search engines (ChatGPT, Claude, Perplexity, Google AI) and peer browser agents — and exposes its own deterministic auditing tools across the web via a public read-only action bridge.

## Why SitePulse?

- **Grounded 2-Agent Architecture:** `sitepulse_advisor` handles read-only diagnostics, 20-AI-crawler `robots.txt` simulations, B2B lead hygiene cleaning, cloud cost calculations, and reversible workbench updates; `sitepulse_publisher` isolates irreversible dossier commits and archives behind custom confirmation dialogs and version checks.
- **Shared Public Building Block for the Open Agentic Web:** Five stateless read tools (`get_workspace_state`, `get_audit_standards`, `audit_html_snapshot`, `check_ai_crawlers`, `estimate_cloud_cost`) are shared via `/bridge/action-bridge.html` (`callerOrigins: ["*"]`) so any other agentic website can run HTML/GEO/robots.txt checks in-browser.
- **Open-Source Community OAW Toolkit (MIT, Zero Dependencies):** Includes both an interactive browser tool ([`/toolkit.html`](https://sitepulse-agentic.pages.dev/toolkit.html)) and a zero-dependency Node.js CLI (`tools/oaw-quickstart.mjs`) so any developer can scaffold compliant `agent-manifest.json`, `.well-known/nsdeploy-agent.json`, `agent-mcp.json`, and bridge-safe OWASP `_headers` — and run a 12-point pre-flight conformance & zero-secret check before deploying.
- **Zero Lock-In & Full Usability Without an API Key:** Every diagnostic tab works deterministically right in the browser with zero backend server, while Bring-Your-Own-Key (BYOK) LLM settings support Otari, OpenRouter, OpenAI, Gemini, Anthropic, and local Ollama.

## Community CLI Quickstart

```shell
# Verify any static Open Agentic Website pre-flight (12 checks, zero deps)
node tools/oaw-quickstart.mjs --check .

# Scaffold a new Open Agentic Website descriptor bundle in seconds
node tools/oaw-quickstart.mjs --init ./my-oaw-site --name "My App" --url "https://my-app.pages.dev" --network "my_assistant"
```

## Privacy & Bring-Your-Own-Key Notice

When you chat with the embedded assistant, your messages and the page data read by tools are sent directly from your browser to the LLM provider you configure in **AI model settings**. To clean up after testing locally, select **Delete setup** under **Advanced settings (optional)** and close the tab.

## Run & Verify Locally

Requires Node.js 22+. From the `agentic-web` repository root:

```shell
node skills/agentify-website/scripts/build_network.mjs <path-to-sitepulse-agentic>/sitepulse_auditor.hocon --manifest <path-to-sitepulse-agentic>/agent-manifest.json --check
node --test "<path-to-sitepulse-agentic>/tests/*.test.mjs"
node skills/agentify-website/scripts/serve_site.mjs <path-to-sitepulse-agentic> --port 8080
```
