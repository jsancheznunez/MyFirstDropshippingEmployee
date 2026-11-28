---
name: agent-skill-authoring
description: Create, wire and improve Claude Code project subagents (.claude/agents) and skills (.claude/skills) for this team, following the official formats and the project's conventions.
when_to_use: Use when asked to add a new expert or skill, improve an existing agent's prompt or skill content, rewire which skills an agent uses, or audit the team configuration.
metadata:
  roster_id: SK-35
  used_by:
  - agent-skill-architect
---

# Agent & Skill Authoring

Official references (re-read when unsure, since formats evolve): https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/skills. Project conventions: [conventions.md](conventions.md). Validator: `scripts/validate_team.py` in this skill folder.

## Create a new expert agent
1. Confirm the gap: check `docs/expert-roster.md` and routing.md in the expert-panel-coordination skill so you don't duplicate a role.
2. Pick a kebab-case `name` (no `:`, not starting with `-`) and the file `.claude/agents/<name>.md`; the opening `---` must be line 1.
3. Frontmatter: `name`, `description` (when to delegate, starting with the role), `tools` (advisory default: `Read, Grep, Glob, WebSearch, WebFetch, Skill`), `model`, `color` (domain colour), `skills` (preloaded; at most 32).
4. Body: follow the agent template in conventions.md (identity, job, personality, knowledge folder, focus areas, how to work, brief format, boundaries, collaborators).
5. Pick its brain: `model: opus` for deep strategy, legal or finance judgment; `sonnet` for most specialist work; `haiku` for fast, simple lookups.
6. Give it a persona: a unique first name, a voice and a working style (see `docs/agent-brains.md` for the ones already taken).
7. Create `knowledge/<name>/README.md` saying what documents belong there and what doesn't (no secrets or raw customer data). The agent body must tell it to read that folder before every answer.
8. Wire it in: add it to routing.md, to the orchestrator's `tools: Agent(...)` list, to `docs/expert-roster.md`, to `docs/agent-brains.md`, to `knowledge/README.md`, and to the team table in `CLAUDE.md`.

## Create a new skill
1. Folder `.claude/skills/<skill-name>/SKILL.md` (kebab-case). Frontmatter: `name`, `description` (key use case first; description plus `when_to_use` must stay under 1,536 chars), `when_to_use`, `metadata` with `roster_id` and `used_by`.
2. Body: concise, under 500 lines; ground it in `docs/` with source IDs; move long reference material to supporting files.
3. Add the skill to each agent's `skills:` list and keep `metadata.used_by` in sync.
4. Add it to the skill catalog in `docs/expert-roster.md`.

## Improve existing agents or skills
Read the current file and the related docs; make targeted edits (sharper descriptions improve delegation and triggering); keep facts sourced and dated; never weaken safety boundaries (advisory-only, approvals, compliance flags) without the user's explicit request.

## Always finish by
Running `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py` and fixing every error, then summarizing what changed.
