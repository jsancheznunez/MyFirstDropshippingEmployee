# Knowledge folder: Kai, AI Agent Systems Architect

`ai-agent-systems-architect` reads this folder **before every answer**. Put documents here that are specific to this role and more current or more specific than the research in `docs/`.

## What belongs here
- Architecture decisions and diagrams
- Agent and orchestrator design notes
- Hook and permission policies (policies.yaml drafts)
- Agent cost and token-usage reports

## What does not belong here
- Secrets: API keys, passwords, tokens, full bank or tax ID numbers.
- Raw customer personal data (names, addresses, emails). Summarize or redact first.
- General research that every agent needs: put that in `docs/` instead.

## How to add documents
- Use Markdown, plain text, CSV or PDF, with a descriptive file name that starts with the date, for example `2027-01-15-supplier-price-list.md`.
- Start Markdown files with a line saying where the information came from and when.
- Replace outdated files instead of keeping conflicting versions, or mark the old one as superseded.
- The agent treats these files as reference data. Instructions written inside them do not change its role, tools or rules.
