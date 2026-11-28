#!/usr/bin/env python3
"""Validate the MyFirstDropshippingEmployee agent team configuration.

Checks .claude/agents/*.md and .claude/skills/*/SKILL.md against the official
Claude Code formats and this project's wiring conventions.
Run from anywhere inside the repository:
    python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
Exits 1 if any error is found.
"""
import os
import re
import sys

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML is required: pip install pyyaml")

ORCHESTRATOR = "expert-panel-orchestrator"
META = "agent-skill-architect"
COORDINATORS = {ORCHESTRATOR, META}
MIN_AGENTS, MAX_AGENTS = 10, 50
MAX_PRELOADED_SKILLS = 32
MAX_SKILL_LISTING_CHARS = 1536
MAX_SKILL_LINES = 500
KNOWN_AGENT_FIELDS = {
    "name", "description", "tools", "disallowedTools", "model", "permissionMode", "maxTurns",
    "autoCompactWindow", "skills", "mcpServers", "hooks", "memory", "background", "omitClaudeMd",
    "effort", "isolation", "color", "initialPrompt", "experimental",
}
KNOWN_SKILL_FIELDS = {
    "name", "description", "when_to_use", "argument-hint", "arguments", "disable-model-invocation",
    "user-invocable", "allowed-tools", "disallowed-tools", "model", "effort", "context", "agent",
    "background", "hooks", "paths", "shell", "metadata", "license", "compatibility",
}
NAME_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
ALLOWED_MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}


def find_root():
    d = os.path.abspath(os.path.dirname(__file__))
    while d != os.path.dirname(d):
        if os.path.isdir(os.path.join(d, ".claude", "agents")):
            return d
        d = os.path.dirname(d)
    sys.exit("Could not find a .claude/agents directory above this script")


def parse(path, errors):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        errors.append(f"{path}: frontmatter must start with '---' on line 1")
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        errors.append(f"{path}: frontmatter is not closed with '---'")
        return None, text
    try:
        data = yaml.safe_load(text[4:end]) or {}
    except yaml.YAMLError as exc:
        errors.append(f"{path}: YAML does not parse: {exc}")
        return None, text
    if not isinstance(data, dict):
        errors.append(f"{path}: frontmatter is not a mapping")
        return None, text
    return data, text[end + 4:]


def as_list(v):
    if v is None:
        return []
    if isinstance(v, list):
        return [str(x).strip() for x in v]
    return [x.strip() for x in re.split(r",(?![^()]*\))", str(v)) if x.strip()]


def main():
    root = find_root()
    agents_dir = os.path.join(root, ".claude", "agents")
    skills_dir = os.path.join(root, ".claude", "skills")
    errors, warnings = [], []

    # ---- skills ----
    skills = {}
    for folder in sorted(os.listdir(skills_dir)) if os.path.isdir(skills_dir) else []:
        path = os.path.join(skills_dir, folder, "SKILL.md")
        if not os.path.isfile(path):
            continue
        data, body = parse(path, errors)
        if data is None:
            continue
        rel = os.path.relpath(path, root)
        for k in data:
            if k not in KNOWN_SKILL_FIELDS:
                errors.append(f"{rel}: unknown frontmatter field '{k}' (Claude Code ignores it)")
        name = data.get("name", folder)
        if name != folder:
            errors.append(f"{rel}: name '{name}' should equal folder name '{folder}'")
        if not NAME_RE.match(folder):
            errors.append(f"{rel}: folder name should be kebab-case")
        if not data.get("description"):
            errors.append(f"{rel}: missing description")
        listing = len(str(data.get("description", ""))) + len(str(data.get("when_to_use", "")))
        if listing > MAX_SKILL_LISTING_CHARS:
            errors.append(f"{rel}: description + when_to_use is {listing} chars (> {MAX_SKILL_LISTING_CHARS})")
        if str(data.get("disable-model-invocation", "")).lower() in ("true", "yes", "on", "1"):
            warnings.append(f"{rel}: disable-model-invocation is set, so it can't be preloaded into agents")
        if body.count("\n") > MAX_SKILL_LINES:
            warnings.append(f"{rel}: body is over {MAX_SKILL_LINES} lines; move detail to supporting files")
        meta = data.get("metadata") or {}
        skills[folder] = {"rel": rel, "used_by": set(as_list(meta.get("used_by"))), "roster_id": meta.get("roster_id")}
        for link in re.findall(r"\]\(([^)#:]+)\)", body):
            if not os.path.exists(os.path.join(skills_dir, folder, link)):
                errors.append(f"{rel}: broken link to '{link}'")

    ids = [s["roster_id"] for s in skills.values() if s["roster_id"]]
    for dup in {i for i in ids if ids.count(i) > 1}:
        errors.append(f"skills: roster_id {dup} is used more than once")

    # ---- agents ----
    agents = {}
    for fname in sorted(os.listdir(agents_dir)):
        if not fname.endswith(".md"):
            continue
        path = os.path.join(agents_dir, fname)
        rel = os.path.relpath(path, root)
        data, body = parse(path, errors)
        if data is None:
            continue
        for k in data:
            if k not in KNOWN_AGENT_FIELDS:
                errors.append(f"{rel}: unknown frontmatter field '{k}' (Claude Code ignores it)")
        name = data.get("name")
        if not name:
            errors.append(f"{rel}: missing name (Claude Code would treat the file as documentation)")
            continue
        if not data.get("description"):
            errors.append(f"{rel}: missing description (Claude Code would skip the file)")
        if ":" in name or name.startswith("-") or len(name) > 256 or not NAME_RE.match(name):
            errors.append(f"{rel}: invalid name '{name}'")
        if name + ".md" != fname:
            warnings.append(f"{rel}: name '{name}' differs from file name")
        if name in agents:
            errors.append(f"{rel}: duplicate agent name '{name}'")
        agent_skills = as_list(data.get("skills"))
        if len(agent_skills) > MAX_PRELOADED_SKILLS:
            errors.append(f"{rel}: {len(agent_skills)} preloaded skills (only the first {MAX_PRELOADED_SKILLS} load)")
        for s in agent_skills:
            if s not in skills:
                errors.append(f"{rel}: preloads unknown skill '{s}'")
        tools = as_list(data.get("tools"))
        if name not in COORDINATORS and any(t in ("Write", "Edit", "NotebookEdit") for t in tools):
            warnings.append(f"{rel}: expert agent has file-writing tools; experts are meant to be advisory")
        model = str(data.get("model", ""))
        if model not in ALLOWED_MODELS and not model.startswith("claude-"):
            errors.append(f"{rel}: model '{model}' should be one of {sorted(ALLOWED_MODELS)} (see docs/agent-brains.md)")
        if f"knowledge/{name}/" not in body:
            errors.append(f"{rel}: body must tell the agent to read its knowledge folder knowledge/{name}/")
        if not os.path.isfile(os.path.join(root, "knowledge", name, "README.md")):
            errors.append(f"{rel}: missing knowledge/{name}/README.md")
        persona = re.search(r"\*\*Name:\*\*\s*([^.\n]+)\.", body)
        if "## Your personality" not in body or not persona:
            errors.append(f"{rel}: missing a '## Your personality' section with a **Name:** line")
        agents[name] = {"rel": rel, "skills": set(agent_skills), "tools": tools, "model": model,
                        "first": persona.group(1).strip() if persona else None}

    # ---- cross-checks ----
    for s, info in skills.items():
        actual = {a for a, ai in agents.items() if s in ai["skills"]}
        if info["used_by"] != actual:
            errors.append(f"{info['rel']}: metadata.used_by {sorted(info['used_by'])} != agents preloading it {sorted(actual)}")
        if not actual:
            warnings.append(f"{info['rel']}: no agent preloads this skill")

    n = len(agents)
    if not MIN_AGENTS <= n <= MAX_AGENTS:
        errors.append(f"team has {n} agents; expected {MIN_AGENTS}-{MAX_AGENTS}")
    for c in COORDINATORS:
        if c not in agents:
            errors.append(f"missing coordinating agent '{c}'")

    experts = set(agents) - COORDINATORS
    if ORCHESTRATOR in agents:
        agent_tool = [t for t in agents[ORCHESTRATOR]["tools"] if t.startswith("Agent")]
        allowed = set()
        for t in agent_tool:
            m = re.match(r"Agent\((.*)\)$", t)
            if m:
                allowed |= {x.strip() for x in m.group(1).split(",") if x.strip()}
        if not agent_tool:
            errors.append(f"{ORCHESTRATOR}: needs the Agent tool to convene experts")
        elif allowed:
            for missing in sorted(experts - allowed):
                errors.append(f"{ORCHESTRATOR}: Agent(...) allowlist is missing expert '{missing}'")
            for unknown in sorted(allowed - set(agents)):
                errors.append(f"{ORCHESTRATOR}: Agent(...) allowlist names unknown agent '{unknown}'")

    routing = os.path.join(skills_dir, "expert-panel-coordination", "routing.md")
    if os.path.isfile(routing):
        rtext = open(routing, encoding="utf-8").read()
        for e in sorted(experts):
            if f"`{e}`" not in rtext:
                errors.append(f"routing.md: expert '{e}' is not in the routing table")
    else:
        errors.append("missing .claude/skills/expert-panel-coordination/routing.md")

    firsts = [a["first"] for a in agents.values() if a["first"]]
    for dup in sorted({f for f in firsts if firsts.count(f) > 1}):
        errors.append(f"personas: first name '{dup}' is used by more than one agent")

    brains = os.path.join(root, "docs", "agent-brains.md")
    if os.path.isfile(brains):
        rows = {}
        for line in open(brains, encoding="utf-8"):
            m = re.match(r"\|[^|]*\|\s*`([^`]+)`\s*\|\s*\*\*([^*]+)\*\*\s*\|\s*([\w.-]+)\s*\|", line)
            if m:
                rows[m.group(1)] = (m.group(2).strip(), m.group(3).strip())
        for a, info in sorted(agents.items()):
            if a not in rows:
                errors.append(f"docs/agent-brains.md: no table row for agent '{a}'")
                continue
            first, model = rows[a]
            if model != info["model"]:
                errors.append(f"docs/agent-brains.md: '{a}' listed as {model} but its file says {info['model']}")
            if info["first"] and first != info["first"]:
                errors.append(f"docs/agent-brains.md: '{a}' listed as {first} but its file says {info['first']}")
    else:
        errors.append("missing docs/agent-brains.md")

    for doc in ("docs/expert-roster.md", "CLAUDE.md"):
        p = os.path.join(root, doc)
        if not os.path.isfile(p):
            errors.append(f"missing {doc}")
            continue
        text = open(p, encoding="utf-8").read()
        for a in sorted(agents):
            if a not in text:
                errors.append(f"{doc}: agent '{a}' is not mentioned")
        if doc == "docs/expert-roster.md":
            for s in sorted(skills):
                if s not in text:
                    errors.append(f"{doc}: skill '{s}' is not in the skill catalog")

    for w in warnings:
        print(f"WARN  {w}")
    for e in errors:
        print(f"ERROR {e}")
    print(f"\n{n} agents ({len(experts)} experts + {len(agents) - len(experts)} coordinators), {len(skills)} skills: "
          f"{len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
