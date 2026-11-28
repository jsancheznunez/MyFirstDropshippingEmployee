import { useEffect, useRef, useState } from "react";
import type { Agent, TeamRound } from "../types";
import { Avatar, Composer, Markdown, ModelPill, Notices } from "./ui";

const EXAMPLES = [
  "A supplier sells a silicone sink organizer for $8.20 plus $4.80 shipping from Ohio. Should we list it, at what price, and what should the page avoid claiming?",
  "Our first Meta test spent $240 on a $34.99 car trunk organizer: 3,100 clicks, 9 add-to-carts, 2 purchases. Kill it, fix it, or scale it?",
  "A supplier missed its 3-day processing promise on 14 orders and two customers opened chargebacks. What do we do today?",
  "Are we ready to launch our first 10 products next month? What's missing?",
];

const DEMO_EXAMPLES = [
  "I'm thinking of selling a silicone sink organizer that costs me $8.20 plus $4.80 shipping. How should I price it, and what should the product page avoid claiming?",
  "What should a beginner check before choosing a U.S.-based dropshipping supplier?",
  "My first Facebook ad test got 3,100 clicks but only 2 sales. What could be wrong?",
  "What are the main legal rules a new U.S. online store should know about?",
];

const PHASE_LABEL: Record<TeamRound["phase"], string> = {
  planning: "is choosing the panel…",
  briefing: "is collecting the experts' briefs…",
  summarizing: "is writing the combined answer…",
  done: "",
  error: "",
};

export function TeamView({ orchestrator, rounds, busy, onAsk, onClear, onMenu, agentsByName, demo, maxLength }: {
  orchestrator: Agent;
  rounds: TeamRound[];
  busy: boolean;
  onAsk: (question: string) => void;
  onClear: () => void;
  onMenu: () => void;
  agentsByName: Record<string, Agent>;
  demo: boolean;
  maxLength?: number;
}) {
  const [seed, setSeed] = useState<string>();
  const endRef = useRef<HTMLDivElement>(null);
  const last = rounds[rounds.length - 1];
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [rounds.length, last?.answer, last?.phase]);
  const o = orchestrator;

  return (
    <section className="main" aria-label="Ask the whole team">
      <header className="chat-head">
        <button type="button" className="menu-button" onClick={onMenu} aria-label="Show experts">☰</button>
        <Avatar name={o.first} model={o.model} size="lg" />
        <div className="chat-id">
          <h2>Ask the whole team <span className="role">· led by {o.first}</span></h2>
          <p className="voice">{o.first} picks the right experts, they answer independently, and {o.first} combines their briefs into one answer.</p>
        </div>
        <ModelPill model={o.model} />
        {rounds.length > 0 && <button type="button" className="ghost small" onClick={onClear} disabled={busy}>New session</button>}
      </header>

      <div className="scroll">
        {rounds.length === 0 && (
          <div className="empty">
            <p>Use the team for questions that cross several areas: products, suppliers, pricing, legal, marketing, operations. Try one of these:</p>
            <div className="suggestions">
              {(demo ? DEMO_EXAMPLES : EXAMPLES).map((s) => <button type="button" key={s} className="suggestion" onClick={() => setSeed(s)}>{s}</button>)}
            </div>
          </div>
        )}

        <ol className="messages">
          {rounds.map((r) => (
            <li key={r.id} className="round">
              <div className="msg user"><div className="bubble"><p>{r.question}</p></div></div>

              <div className="answer">
                <div className="answer-head">
                  <Avatar name={o.first} model={o.model} size="sm" /><strong>{o.first}</strong>
                  {PHASE_LABEL[r.phase] && <span className="typing">{PHASE_LABEL[r.phase]}</span>}
                </div>

                {r.framing && <p className="framing"><span className="eyebrow">The decision</span>{r.framing}</p>}

                {r.experts.length > 0 && (
                  <div className="panel">
                    <p className="eyebrow">Panel ({r.experts.length})</p>
                    <ul className="panel-list">
                      {r.experts.map((e) => (
                        <li key={e.agent} className={`panel-item s-${e.status}`}>
                          <details>
                            <summary>
                              <Avatar name={e.first} model={agentsByName[e.agent]?.model ?? e.model} size="sm" />
                              <span className="panel-who"><strong>{e.first}</strong> <span className="muted">{e.title}</span></span>
                              <span className={`status s-${e.status}`}>{e.status === "waiting" ? "waiting" : e.status === "streaming" ? "answering" : e.status === "done" ? "brief ready" : "failed"}</span>
                            </summary>
                            <p className="subq"><span className="eyebrow">Asked</span>{e.subQuestion}</p>
                            {e.text && <Markdown text={e.text} />}
                            {e.error && <p className="error">{e.error}</p>}
                          </details>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {r.answer && <div className="final"><Markdown text={r.answer} /></div>}
                <Notices notices={r.notices} />
                {r.error && <p className="error" role="alert">{r.error}</p>}
              </div>
            </li>
          ))}
        </ol>
        <div ref={endRef} />
      </div>

      <Composer placeholder="Ask the whole team…" disabled={busy} onSend={onAsk} seed={seed} onSeedUsed={() => setSeed(undefined)} maxLength={maxLength} />
    </section>
  );
}
