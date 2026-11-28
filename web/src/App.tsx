import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import data from "./generated/agents.json";
import { PasswordRequiredError, postJson, postStream, setPassword } from "./api";
import { load, save } from "./storage";
import type { Agent, ChatMessage, ModelTier, PanelExpert, StreamEvent, TeamData, TeamRound } from "./types";
import { Sidebar, TEAM_ID } from "./components/Sidebar";
import { ChatView } from "./components/ChatView";
import { TeamView } from "./components/TeamView";
import { DemoBanner, DemoNoticeDialog, PasswordDialog } from "./components/ui";

const TEAM = data as unknown as TeamData;
const ORCHESTRATOR = TEAM.agents.find((a) => !a.chattable);
const BY_NAME: Record<string, Agent> = Object.fromEntries(TEAM.agents.map((a) => [a.name, a]));
const CHATS_KEY = "experts.chats.v1";
const ROUNDS_KEY = "experts.team.v1";
const SELECTED_KEY = "experts.selected";
const DEMO = TEAM.demo;
const DEMO_ACK_KEY = "experts.demo-notice-accepted.v1";

interface PlanResponse {
  framing: string;
  experts: { agent: string; first: string; title: string; model: ModelTier; subQuestion: string }[];
}

/** Completed user/assistant pairs, with assistant turns echoed exactly as the API returned them. */
function buildHistory(messages: ChatMessage[]): { role: "user" | "assistant"; content: unknown }[] {
  const out: { role: "user" | "assistant"; content: unknown }[] = [];
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    const next = messages[i + 1];
    if (m.role !== "user") continue;
    if (next?.role === "assistant" && !next.pending && (next.content?.length || next.text)) {
      out.push({ role: "user", content: m.text });
      out.push({ role: "assistant", content: next.content?.length ? next.content : next.text });
      i++;
    }
  }
  return out;
}

export default function App() {
  const [selected, setSelected] = useState<string>(() => {
    const s = load<string>(SELECTED_KEY, TEAM_ID);
    return s === TEAM_ID || BY_NAME[s]?.chattable ? s : TEAM_ID;
  });
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>(() => load(CHATS_KEY, {}));
  const [rounds, setRounds] = useState<TeamRound[]>(() => load(ROUNDS_KEY, []));
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [navOpen, setNavOpen] = useState(false);
  const [needPassword, setNeedPassword] = useState(false);
  const [demoAccepted, setDemoAccepted] = useState(() => !DEMO || load<boolean>(DEMO_ACK_KEY, false));
  const retry = useRef<(() => void) | null>(null);

  // Persist only settled conversations; drop half-streamed placeholders.
  useEffect(() => {
    const settled = Object.fromEntries(Object.entries(chats).map(([k, v]) => [k, v.filter((m) => !m.pending)]));
    save(CHATS_KEY, settled);
  }, [chats]);
  useEffect(() => { save(ROUNDS_KEY, rounds.filter((r) => r.phase === "done" || r.phase === "error").slice(-20)); }, [rounds]);
  useEffect(() => { save(SELECTED_KEY, selected); }, [selected]);

  const setBusyFor = useCallback((id: string, on: boolean) => {
    setBusy((prev) => { const next = new Set(prev); if (on) next.add(id); else next.delete(id); return next; });
  }, []);

  const handleAuth = useCallback((err: unknown, again: () => void): boolean => {
    if (err instanceof PasswordRequiredError) {
      retry.current = again;
      setNeedPassword(true);
      return true;
    }
    return false;
  }, []);

  // ---------- one expert ----------
  const sendChat = useCallback((agentName: string, text: string) => {
    const prior = (chats[agentName] ?? []).filter((m) => !m.pending);
    const full = [...buildHistory(prior), { role: "user" as const, content: text }];
    // The demo caps history length: keep the most recent complete turns (an odd count, so it starts with a user message).
    const keep = DEMO ? DEMO.maxMessages - (DEMO.maxMessages % 2 === 0 ? 1 : 0) : full.length;
    const history = full.slice(-keep);
    const update = (fn: (m: ChatMessage) => ChatMessage) => setChats((prev) => {
      const list = [...(prev[agentName] ?? [])];
      list[list.length - 1] = fn(list[list.length - 1]);
      return { ...prev, [agentName]: list };
    });
    setChats((prev) => ({ ...prev, [agentName]: [...prior, { role: "user", text }, { role: "assistant", text: "", pending: true }] }));
    setBusyFor(agentName, true);

    postStream("/api/chat", { agent: agentName, messages: history }, (e: StreamEvent) => {
      if (e.t === "text") update((m) => ({ ...m, text: m.text + e.v }));
      else if (e.t === "notice") update((m) => ({ ...m, notices: [...(m.notices ?? []), e.v] }));
      else if (e.t === "error") update((m) => ({ ...m, pending: false, error: e.v }));
      else if (e.t === "done") update((m) => ({ ...m, pending: false, content: e.content ?? null, model: e.model }));
    })
      .catch((err: unknown) => {
        if (handleAuth(err, () => sendChat(agentName, text))) {
          setChats((prev) => ({ ...prev, [agentName]: prior }));
          return;
        }
        update((m) => ({ ...m, pending: false, error: err instanceof Error ? err.message : "Request failed." }));
      })
      .finally(() => setBusyFor(agentName, false));
  }, [chats, handleAuth, setBusyFor]);

  // ---------- whole team ----------
  const askTeam = useCallback(async (question: string) => {
    const id = `${Date.now()}`;
    const patch = (fn: (r: TeamRound) => TeamRound) => setRounds((prev) => prev.map((r) => (r.id === id ? fn(r) : r)));
    const patchExpert = (agent: string, fn: (e: PanelExpert) => PanelExpert) =>
      patch((r) => ({ ...r, experts: r.experts.map((e) => (e.agent === agent ? fn(e) : e)) }));
    const earlier = rounds.filter((r) => r.phase === "done" && r.answer).slice(-3).map((r) => ({ question: r.question, answer: r.answer }));

    setRounds((prev) => [...prev, { id, question, phase: "planning", experts: [], answer: "", notices: [] }]);
    setBusyFor(TEAM_ID, true);
    try {
      // Step 1: the orchestrator frames the question and picks the panel.
      const plan = await postJson<PlanResponse>("/api/panel/plan", { question, history: earlier });
      patch((r) => ({
        ...r, framing: plan.framing, phase: "briefing",
        experts: plan.experts.map((e) => ({ ...e, text: "", status: "waiting" })),
      }));

      // Step 2: every expert writes an independent brief, in parallel.
      const briefs = await Promise.all(plan.experts.map(async (e) => {
        let text = "";
        let error: string | undefined;
        patchExpert(e.agent, (x) => ({ ...x, status: "streaming" }));
        try {
          await postStream("/api/chat", { agent: e.agent, mode: "brief", question, framing: plan.framing, subQuestion: e.subQuestion }, (ev) => {
            if (ev.t === "text") { text += ev.v; patchExpert(e.agent, (x) => ({ ...x, text: x.text + ev.v })); }
            else if (ev.t === "error") error = ev.v;
          });
        } catch (err) {
          if (err instanceof PasswordRequiredError) throw err;
          error = err instanceof Error ? err.message : "Request failed.";
        }
        patchExpert(e.agent, (x) => ({ ...x, status: error && !text ? "error" : "done", error }));
        return { agent: e.agent, text, error };
      }));
      if (briefs.every((b) => !b.text)) throw new Error("None of the experts could answer. Check the errors above and try again.");

      // Step 3: the orchestrator merges the briefs into one answer.
      patch((r) => ({ ...r, phase: "summarizing" }));
      let failed = "";
      await postStream("/api/panel/summary", { question, framing: plan.framing, briefs }, (ev) => {
        if (ev.t === "text") patch((r) => ({ ...r, answer: r.answer + ev.v }));
        else if (ev.t === "notice") patch((r) => ({ ...r, notices: [...r.notices, ev.v] }));
        else if (ev.t === "error") failed = ev.v;
      });
      patch((r) => ({ ...r, phase: failed ? "error" : "done", error: failed || undefined }));
    } catch (err) {
      if (handleAuth(err, () => askTeam(question))) {
        setRounds((prev) => prev.filter((r) => r.id !== id));
        return;
      }
      patch((r) => ({ ...r, phase: "error", error: err instanceof Error ? err.message : "Request failed." }));
    } finally {
      setBusyFor(TEAM_ID, false);
    }
  }, [rounds, handleAuth, setBusyFor]);

  const select = (id: string) => { setSelected(id); setNavOpen(false); };
  const agent = BY_NAME[selected];
  const domains = useMemo(() => TEAM.domains, []);

  return (
    <div className={`app${navOpen ? " nav-open" : ""}`}>
      <Sidebar agents={TEAM.agents} domains={domains} selected={selected} onSelect={select} orchestrator={ORCHESTRATOR} busy={busy} demo={!!DEMO} />
      <button type="button" className="scrim" aria-label="Close expert list" onClick={() => setNavOpen(false)} tabIndex={navOpen ? 0 : -1} />
      {selected === TEAM_ID || !agent ? (
        ORCHESTRATOR && (
          <TeamView
            orchestrator={ORCHESTRATOR}
            rounds={rounds}
            busy={busy.has(TEAM_ID)}
            onAsk={askTeam}
            onClear={() => setRounds([])}
            onMenu={() => setNavOpen(true)}
            agentsByName={BY_NAME}
            demo={!!DEMO}
            maxLength={DEMO?.maxUserChars}
          />
        )
      ) : (
        <ChatView
          key={agent.name}
          agent={agent}
          messages={chats[agent.name] ?? []}
          busy={busy.has(agent.name)}
          onSend={(text) => sendChat(agent.name, text)}
          onClear={() => setChats((prev) => ({ ...prev, [agent.name]: [] }))}
          onMenu={() => setNavOpen(true)}
          demo={!!DEMO}
          maxLength={DEMO?.maxUserChars}
        />
      )}
      {DEMO && <DemoBanner />}
      {DEMO && !demoAccepted && (
        <DemoNoticeDialog notice={DEMO.notice} onAccept={() => { save(DEMO_ACK_KEY, true); setDemoAccepted(true); }} />
      )}
      {needPassword && (
        <PasswordDialog
          onCancel={() => { setNeedPassword(false); retry.current = null; }}
          onSubmit={(pw) => {
            setPassword(pw);
            setNeedPassword(false);
            const again = retry.current;
            retry.current = null;
            again?.();
          }}
        />
      )}
    </div>
  );
}
