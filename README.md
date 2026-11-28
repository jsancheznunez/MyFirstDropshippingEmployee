# MyFirstDropshippingEmployee

An AI-powered team of Claude agents designed to run an automated Shopify dropshipping business that sells general products from reliable U.S.-based suppliers. The agents work under human approval checkpoints.

## Knowledge base

All research and design documents are in [`docs/`](docs/README.md):

- Market, product, supplier, competitor research
- Shopify platform and integrations, Claude Agent SDK and MCP automation
- Profitability, costs, legal and compliance, marketing, fulfillment, and risks
- Agent team architecture, workflows and approval checkpoints, per-agent specs, and the roadmap

Start at **[docs/README.md](docs/README.md)**.

## Expert advisory team

The repo includes 32 Claude Code project subagents (30 experts, an orchestrator and a meta agent) and 35 shared skills under `.claude/`. Ask `@expert-panel-orchestrator` any question to get one combined answer from the right experts. Each agent has its own knowledge folder in `knowledge/`, a persona and a model chosen for its role ([docs/agent-brains.md](docs/agent-brains.md)). See **[CLAUDE.md](CLAUDE.md)** for details.

## Web app

`web/` is a React app for chatting with the experts in a browser. It has a sidebar with every agent, a chat window, and an "Ask the whole team" mode that runs through the orchestrator. Claude API calls run in Netlify Functions, so the API key never reaches the browser. A separate **public demo version** (general research only, cheaper models, rate limits, disclaimer) can be deployed from the same code with `DEMO_MODE=true`. Deploy steps for both are in **[web/README.md](web/README.md)**. `netlify.toml` at the repository root configures the Netlify build.

