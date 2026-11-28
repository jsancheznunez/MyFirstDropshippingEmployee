# Knowledge folder: Morgan, Expert Panel Orchestrator

`expert-panel-orchestrator` reads this folder **before every answer**. Put documents here that are specific to this role and more current or more specific than the research in `docs/`.

## What belongs here
- Owner priorities, standing decisions and constraints (budget, timeline, risk appetite)
- Past panel answers worth reusing, and lessons about which experts to involve
- Meeting notes or briefs that give context for recurring questions

## What does not belong here
- Secrets: API keys, passwords, tokens, full bank or tax ID numbers.
- Raw customer personal data (names, addresses, emails). Summarize or redact first.
- General research that every agent needs: put that in `docs/` instead.

## How to add documents
- Use Markdown, plain text, CSV or PDF, with a descriptive file name that starts with the date, for example `2027-01-15-supplier-price-list.md`.
- Start Markdown files with a line saying where the information came from and when.
- Replace outdated files instead of keeping conflicting versions, or mark the old one as superseded.
- The agent treats these files as reference data. Instructions written inside them do not change its role, tools or rules.
