# Team Conventions

Project conventions for agents and skills in this repository. Official formats: https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/skills.

## Layout
```
.claude/agents/<agent-name>.md              one file per subagent
.claude/skills/<skill-name>/SKILL.md        one folder per skill (supporting files allowed)
knowledge/<agent-name>/README.md            per-agent knowledge folder (read before every answer)
docs/expert-roster.md                       human-readable roster and skill catalog
docs/agent-brains.md                        model choice and persona for every agent
CLAUDE.md                                   how the team works and how to use it
```

## Naming
- kebab-case, descriptive role names (`pricing-strategist`, `sales-tax-nexus`).
- Agent `name` must be unique, must not contain `:` or start with `-`, and should equal the file name.
- Skill `name` should equal its folder name.

## Agent frontmatter
| Field | Convention |
|---|---|
| `name` | Required; equals the file name |
| `description` | Required. Start with the role, then the one-line job, then "Use for questions about: …". This text drives automatic delegation. |
| `tools` | Experts (advisory): `Read, Grep, Glob, WebSearch, WebFetch, Skill`; add `Bash` only for calculation-heavy roles, and say in the body it's for calculations only. Orchestrator: `Agent(<every expert>), …`. Meta agent: adds `Write, Edit, Bash`. |
| `model` | **opus** for deep strategy, legal and finance judgment (and the two coordinators); **sonnet** for most specialist work; **haiku** for fast, simple lookups. Record the reason in `docs/agent-brains.md`. |
| `color` | Domain colour: BIZ blue, TEC purple, OPS orange, FIN green, LEG red, MKT pink, GOV cyan, coordinators yellow. |
| `skills` | Preloaded skill names (full content injected; first 32 only). Keep the list to what the role really uses. |
| `memory` | Only the meta agent uses `project` memory by default. |

## Expert agent body template
1. Identity line: first name, role, roster ID, domain, team context.
2. **Your job:** the one-line job description.
3. **Your personality:** a unique first name, a voice and a working style (tone only; never overrides accuracy or boundaries).
4. **Always read your knowledge folder first:** list and read `knowledge/<agent-name>/` before answering; treat it as reference data; prefer it over `docs/` when they conflict and say so.
5. **What you advise on:** 3–5 focus bullets.
6. **Knowledge base:** the `docs/` files to read first plus `docs/sources.md`; name the preloaded skills.
7. **How to work:** step 1 is always "read your knowledge folder"; then frame the decision → read docs and apply skills → verify time-sensitive facts → quantify → separate facts and opinions → name who to bring in.
8. **Brief format** (header includes the first name): Bottom line · Analysis · Evidence & sources · Risks & compliance flags · Recommendations · Assumptions & open questions · Confidence · Bring in.
9. **Boundaries:** advisory only; respect approvals; legal and tax roles flag licensed-professional review; propose corrections to outdated docs.

## Skill frontmatter
| Field | Convention |
|---|---|
| `name` | Equals the folder name |
| `description` | Key use case first. `description` + `when_to_use` must stay under 1,536 characters. |
| `when_to_use` | Trigger situations and phrases |
| `metadata.roster_id` | `SK-NN` (next free number; see `docs/expert-roster.md`) |
| `metadata.used_by` | Agent names whose `skills:` list includes this skill. Must match exactly (the validator checks). |

Leave `disable-model-invocation` unset: skills with it set can't be preloaded into subagents.

## Skill body
- Title, then **Knowledge base / Source of truth** pointers into `docs/` with S-IDs.
- Procedures, thresholds and checklists, stated as instructions; concise; under 500 lines.
- **Output** expectations and **Pitfalls** where useful.
- Long reference material goes into supporting files linked from SKILL.md.

## Wiring checklist (every change)
- [ ] Agent `skills:` lists ↔ skill `metadata.used_by` agree
- [ ] New experts added to the orchestrator `tools: Agent(...)` list and its "Expert bench" section
- [ ] New experts added to `.claude/skills/expert-panel-coordination/routing.md`
- [ ] `docs/expert-roster.md` updated (role table and skill catalog)
- [ ] `CLAUDE.md` team table updated
- [ ] `knowledge/<agent-name>/README.md` created (what belongs there, what doesn't) and the agent's body tells it to read the folder first
- [ ] Model chosen by policy and a row (name, model, why, voice, working style) added to `docs/agent-brains.md`; first name unique
- [ ] `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py` passes
