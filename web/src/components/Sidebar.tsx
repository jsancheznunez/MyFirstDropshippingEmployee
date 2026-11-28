import { useMemo, useState } from "react";
import type { Agent } from "../types";
import { Avatar, ModelPill } from "./ui";

export const TEAM_ID = "team";

export function Sidebar({ agents, domains, selected, onSelect, orchestrator, busy, demo }: {
  agents: Agent[];
  domains: string[];
  selected: string;
  onSelect: (id: string) => void;
  orchestrator?: Agent;
  busy: Set<string>;
  demo: boolean;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => a.chattable && (!q || [a.first, a.title, a.name, a.domain, a.voice, ...a.skills].join(" ").toLowerCase().includes(q)));
  }, [agents, query]);

  return (
    <nav className="sidebar" aria-label="Experts">
      <div className="sidebar-head">
        <p className="eyebrow">MyFirstDropshippingEmployee{demo && <span className="demo-tag">Public demo</span>}</p>
        <h1>Talk to your experts</h1>
      </div>

      {orchestrator && (
        <button
          type="button"
          className={`team-button${selected === TEAM_ID ? " active" : ""}`}
          onClick={() => onSelect(TEAM_ID)}
          aria-current={selected === TEAM_ID ? "page" : undefined}
        >
          <Avatar name={orchestrator.first} model={orchestrator.model} />
          <span className="team-text">
            <strong>Ask the whole team</strong>
            <span>{orchestrator.first} picks the experts and combines their answers</span>
          </span>
          {busy.has(TEAM_ID) && <span className="busy-dot" aria-label="Working" />}
        </button>
      )}

      <label htmlFor="agent-search" className="sr-only">Search experts</label>
      <input id="agent-search" className="search" type="search" placeholder="Search by name, role or skill" value={query} onChange={(e) => setQuery(e.target.value)} />

      <div className="agent-list">
        {domains.map((domain) => {
          const list = filtered.filter((a) => a.domain === domain);
          if (!list.length) return null;
          return (
            <section key={domain} className="domain">
              <h2 className="eyebrow">{domain}</h2>
              <ul>
                {list.map((a) => (
                  <li key={a.name}>
                    <button
                      type="button"
                      className={`agent-item${selected === a.name ? " active" : ""}`}
                      onClick={() => onSelect(a.name)}
                      aria-current={selected === a.name ? "page" : undefined}
                    >
                      <Avatar name={a.first} model={a.model} size="sm" />
                      <span className="agent-text">
                        <span className="agent-line"><strong>{a.first}</strong><ModelPill model={a.model} /></span>
                        <span className="agent-title">{a.title}</span>
                        <span className="agent-voice">{a.voice}</span>
                      </span>
                      {busy.has(a.name) && <span className="busy-dot" aria-label="Working" />}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {!filtered.length && <p className="muted pad">No experts match “{query}”.</p>}
      </div>
    </nav>
  );
}
