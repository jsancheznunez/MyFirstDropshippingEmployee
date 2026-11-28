// Request handlers for /api/chat, /api/panel/plan and /api/panel/summary.
import { z } from "zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import {
  DEMO, MAX_USER_CHARS, MODEL_IDS, TEAM, HttpError, budget, fallbackParams, getClient, readJson, streamClaude, tierOf, validateMessages,
} from "./claude.mts";

const MAX_PANEL = 5;

function text(value: unknown, field: string, required = true, max = 20_000): string {
  if (value === undefined && !required) return "";
  if (typeof value !== "string" || (required && !value.trim())) throw new HttpError(400, `${field} is required.`);
  if (value.length > max) throw new HttpError(413, `${field} is longer than ${max} characters.`);
  return value.trim();
}

// ---------- POST /api/chat: one expert (chat), or one expert's brief for a panel ----------
interface ChatBody { agent?: unknown; mode?: unknown; messages?: unknown; question?: unknown; framing?: unknown; subQuestion?: unknown }

export async function chat(req: Request): Promise<Response> {
  const body = await readJson<ChatBody>(req);
  const agent = typeof body.agent === "string" ? TEAM.agents[body.agent] : undefined;
  if (!agent) throw new HttpError(404, "Unknown agent.");
  const tier = tierOf(agent.model);

  if (body.mode === "brief") {
    const question = text(body.question, "question", true, MAX_USER_CHARS);
    const subQuestion = text(body.subQuestion, "subQuestion", true, 4000);
    const framing = text(body.framing, "framing", false, 2000);
    const prompt = [
      `${TEAM.orchestrator.first}, the panel orchestrator, has asked you for an independent brief. Other experts are answering their own sub-questions at the same time; you won't see their answers.`,
      `<user_question>\n${question}\n</user_question>`,
      framing ? `<framing>\n${framing}\n</framing>` : "",
      `<your_sub_question>\n${subQuestion}\n</your_sub_question>`,
      `Answer in your brief format, in at most about ${DEMO ? 200 : 350} words. Put the numbers and sources that matter in the brief; the orchestrator will merge it with the others.`,
    ].filter(Boolean).join("\n\n");
    const b = budget("brief", { maxTokens: 3000, effort: "low" });
    return streamClaude({ tier, system: agent.system, messages: [{ role: "user", content: prompt }], ...b });
  }

  const messages = validateMessages(body.messages);
  return streamClaude({ tier, system: agent.system, messages, ...budget("chat", { maxTokens: 6000, effort: "medium" }) });
}

// ---------- POST /api/panel/plan: the orchestrator frames the question and picks the panel ----------
const EXPERT_NAMES = Object.keys(TEAM.agents).filter((n) => n !== "agent-skill-architect");
const PlanSchema = z.object({
  framing: z.string().describe("The question restated as a decision or deliverable, in one or two sentences."),
  experts: z.array(z.object({
    agent: z.enum(EXPERT_NAMES as [string, ...string[]]),
    subQuestion: z.string().describe("The specific question this expert should answer, with the context it needs."),
  })).describe("The smallest panel that covers the question: usually 2-4 experts, at most 5."),
});

interface PlanBody { question?: unknown; history?: unknown }

export async function plan(req: Request): Promise<Response> {
  const body = await readJson<PlanBody>(req);
  const question = text(body.question, "question", true, MAX_USER_CHARS);

  // Earlier panel answers in this conversation, so follow-up questions have context.
  const history = Array.isArray(body.history) ? body.history.slice(DEMO ? -1 : -3) : [];
  const earlier = history
    .filter((h): h is { question: string; answer: string } => typeof h?.question === "string" && typeof h?.answer === "string")
    .map((h) => `<earlier_round>\n<question>${h.question.slice(0, 4000)}</question>\n<panel_answer>${h.answer.slice(0, DEMO ? 3000 : 8000)}</panel_answer>\n</earlier_round>`)
    .join("\n");

  const orch = TEAM.orchestrator;
  const tier = tierOf(orch.model);
  const b = budget("plan", { maxTokens: 4000, effort: "low" });
  const response = await getClient().beta.messages.parse({
    model: MODEL_IDS[tier],
    max_tokens: b.maxTokens,
    system: [{ type: "text", text: orch.planSystem, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: `${earlier ? `${earlier}\n\n` : ""}<question>\n${question}\n</question>` }],
    output_config: { effort: b.effort, format: betaZodOutputFormat(PlanSchema) },
    ...fallbackParams(tier),
  });

  if (response.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined this question.");
  const result = response.parsed_output;
  if (!result) throw new HttpError(502, "The orchestrator didn't return a usable panel. Try again.");

  const seen = new Set<string>();
  const experts = result.experts
    .filter((e) => TEAM.agents[e.agent] && !seen.has(e.agent) && seen.add(e.agent))
    .slice(0, DEMO ? 3 : MAX_PANEL)
    .map((e) => {
      const a = TEAM.agents[e.agent];
      return { agent: a.name, first: a.first, title: a.title, model: a.model, subQuestion: e.subQuestion };
    });
  if (experts.length === 0) throw new HttpError(502, "The orchestrator didn't pick any experts. Try rephrasing the question.");
  return Response.json({ framing: result.framing, experts });
}

// ---------- POST /api/panel/summary: the orchestrator merges the briefs into one answer ----------
interface Brief { agent?: unknown; text?: unknown; error?: unknown }
interface SummaryBody { question?: unknown; framing?: unknown; briefs?: unknown }

export async function summary(req: Request): Promise<Response> {
  const body = await readJson<SummaryBody>(req);
  const question = text(body.question, "question", true, MAX_USER_CHARS);
  if (!Array.isArray(body.briefs) || body.briefs.length === 0 || body.briefs.length > 8) throw new HttpError(400, "briefs must list 1-8 expert briefs.");

  const briefs = (body.briefs as Brief[]).map((b) => {
    const agent = typeof b.agent === "string" ? TEAM.agents[b.agent] : undefined;
    if (!agent) throw new HttpError(400, "A brief names an unknown agent.");
    const who = `agent="${agent.name}" name="${agent.first}" role="${agent.title}"`;
    if (typeof b.error === "string" && b.error) return `<brief ${who} status="failed">${b.error.slice(0, 500)}</brief>`;
    if (typeof b.text !== "string" || !b.text.trim()) return `<brief ${who} status="empty"></brief>`;
    return `<brief ${who}>\n${b.text.slice(0, DEMO ? 4000 : 12_000)}\n</brief>`;
  });

  const framing = typeof body.framing === "string" ? body.framing.slice(0, 2000) : "";
  const prompt = [
    `<user_question>\n${question}\n</user_question>`,
    framing ? `<your_framing>\n${framing}\n</your_framing>` : "",
    `<expert_briefs>\n${briefs.join("\n\n")}\n</expert_briefs>`,
    "Write the combined answer now.",
  ].filter(Boolean).join("\n\n");

  const orch = TEAM.orchestrator;
  return streamClaude({
    tier: tierOf(orch.model),
    system: orch.summarySystem,
    messages: [{ role: "user", content: prompt }],
    ...budget("summary", { maxTokens: 5000, effort: "low" }),
  });
}
