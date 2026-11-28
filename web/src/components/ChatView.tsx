import { useEffect, useRef, useState } from "react";
import type { Agent, ChatMessage } from "../types";
import { Avatar, Composer, Markdown, ModelPill, Notices } from "./ui";

const cap = (m: string) => m.charAt(0).toUpperCase() + m.slice(1);

function suggestions(agent: Agent, demo: boolean): string[] {
  const f = agent.focus.map((x) => x.charAt(0).toLowerCase() + x.slice(1));
  const out = [
    f[0] && `What should I know about ${f[0]} before we launch?`,
    f[1] && `What are the biggest mistakes new stores make with ${f[1]}?`,
    demo ? `What do beginners usually get wrong in your area?` : `What's the first thing you'd want to see in your knowledge folder?`,
  ];
  return out.filter((s): s is string => Boolean(s));
}

export function ChatView({ agent, messages, busy, onSend, onClear, onMenu, demo, maxLength }: {
  agent: Agent;
  messages: ChatMessage[];
  busy: boolean;
  onSend: (text: string) => void;
  onClear: () => void;
  onMenu: () => void;
  demo: boolean;
  maxLength?: number;
}) {
  const [seed, setSeed] = useState<string>();
  const endRef = useRef<HTMLDivElement>(null);
  const last = messages[messages.length - 1];
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages.length, last?.text]);

  return (
    <section className="main" aria-label={`Chat with ${agent.first}`}>
      <header className="chat-head">
        <button type="button" className="menu-button" onClick={onMenu} aria-label="Show experts">☰</button>
        <Avatar name={agent.first} model={agent.model} size="lg" />
        <div className="chat-id">
          <h2>{agent.first} <span className="role">· {agent.title}</span></h2>
          <p className="voice">{agent.voice}</p>
        </div>
        <ModelPill model={agent.model} />
        {messages.length > 0 && <button type="button" className="ghost small" onClick={onClear} disabled={busy}>New chat</button>}
      </header>

      <div className="scroll">
        <details className="about">
          <summary>About {agent.first}: working style, skills and knowledge folder</summary>
          <dl>
            <dt>Job</dt><dd>{agent.job}</dd>
            <dt>Working style</dt><dd>{agent.style}</dd>
            {agent.focus.length > 0 && <><dt>Advises on</dt><dd><ul>{agent.focus.map((f) => <li key={f}>{f}</li>)}</ul></dd></>}
            <dt>Skills ({agent.skills.length})</dt><dd>{agent.skills.join(" · ")}</dd>
            {demo && <><dt>Model</dt><dd>Runs on Claude {cap(agent.model)} in this demo. The full version runs on Claude {cap(agent.fullModel)}.</dd></>}
            <dt>Knowledge folder</dt>
            <dd>{demo ? "Not loaded in the public demo. The demo uses general research only." : <>
              <code>knowledge/{agent.name}/</code>:{" "}
              {agent.knowledgeDocs.length
                ? <>{agent.knowledgeDocs.length} document{agent.knowledgeDocs.length > 1 ? "s" : ""} loaded at build time ({agent.knowledgeDocs.map((d) => d.split("/").pop()).join(", ")})</>
                : "no documents yet. Add files there and redeploy, and this expert will read them before every answer."}
            </>}</dd>
            {agent.docs.length > 0 && <><dt>Research docs loaded</dt><dd>{agent.docs.map((d) => d.replace("docs/", "")).join(" · ")}</dd></>}
          </dl>
        </details>

        {messages.length === 0 && (
          <div className="empty">
            <p>{demo
              ? <>Ask {agent.first} anything about their area. Answers are general information from the team's research, not advice for your situation.</>
              : <>Ask {agent.first} anything about their area. Every answer draws on their skills, knowledge folder and the research in <code>docs/</code>.</>}</p>
            <div className="suggestions">
              {suggestions(agent, demo).map((s) => <button type="button" key={s} className="suggestion" onClick={() => setSeed(s)}>{s}</button>)}
            </div>
          </div>
        )}

        <ol className="messages">
          {messages.map((m, i) => (
            <li key={i} className={`msg ${m.role}`}>
              {m.role === "user" ? (
                <div className="bubble"><p>{m.text}</p></div>
              ) : (
                <div className="answer">
                  <div className="answer-head"><Avatar name={agent.first} model={agent.model} size="sm" /><strong>{agent.first}</strong>{m.pending && <span className="typing">thinking…</span>}</div>
                  {m.text ? <Markdown text={m.text} /> : m.pending ? null : !m.error && <p className="muted">No answer.</p>}
                  <Notices notices={m.notices} />
                  {m.error && <p className="error" role="alert">{m.error}</p>}
                </div>
              )}
            </li>
          ))}
        </ol>
        <div ref={endRef} />
      </div>

      <Composer placeholder={`Message ${agent.first}…`} disabled={busy} onSend={onSend} seed={seed} onSeedUsed={() => setSeed(undefined)} maxLength={maxLength} />
    </section>
  );
}
