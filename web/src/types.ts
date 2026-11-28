export type ModelTier = "opus" | "sonnet" | "haiku";

export interface Agent {
  name: string;
  id: string;
  first: string;
  title: string;
  domain: string;
  model: ModelTier;
  /** The model this agent uses in the full (private) version. */
  fullModel: ModelTier;
  job: string;
  voice: string;
  style: string;
  focus: string[];
  skills: string[];
  knowledgeDocs: string[];
  docs: string[];
  chattable: boolean;
}

export interface DemoInfo {
  notice: string;
  maxUserChars: number;
  maxMessages: number;
}

export interface TeamData {
  generatedAt: string;
  domains: string[];
  agents: Agent[];
  /** Present only in the public demo build. */
  demo: DemoInfo | null;
}

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  /** Assistant content blocks returned by the API, echoed back unchanged on the next turn. */
  content?: unknown[] | null;
  notices?: string[];
  error?: string;
  pending?: boolean;
  model?: string;
}

export type ExpertStatus = "waiting" | "streaming" | "done" | "error";

export interface PanelExpert {
  agent: string;
  first: string;
  title: string;
  model: ModelTier;
  subQuestion: string;
  text: string;
  status: ExpertStatus;
  error?: string;
}

export type RoundPhase = "planning" | "briefing" | "summarizing" | "done" | "error";

export interface TeamRound {
  id: string;
  question: string;
  framing?: string;
  phase: RoundPhase;
  experts: PanelExpert[];
  answer: string;
  notices: string[];
  error?: string;
}

export type StreamEvent =
  | { t: "text"; v: string }
  | { t: "notice"; v: string }
  | { t: "error"; v: string }
  | { t: "done"; stop?: string | null; model?: string; content?: unknown[] | null };
