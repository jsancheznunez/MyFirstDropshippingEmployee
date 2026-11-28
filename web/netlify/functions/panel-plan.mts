// POST /api/panel/plan - step 1 of "Ask the whole team": the orchestrator frames the question and picks the panel.
import type { Config } from "@netlify/functions";
import { z } from "zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { MODEL_IDS, TEAM, HttpError, checkPassword, errorResponse, getClient, readJson, tierOf } from "../../server/claude.mts";

const EXPERT_NAMES = Object.keys(TEAM.agents).filter((n) => n !== "agent-skill-architect");
const MAX_PANEL = 5;

const PlanSchema = z.object({
  framing: z.string().describe("The question restated as a decision or deliverable, in one or two sentences."),
  experts: z.array(z.object({
    agent: z.enum(EXPERT_NAMES as [string, ...string[]]),
    subQuestion: z.string().describe("The specific question this expert should answer, with the context it needs."),
  })).describe("The smallest panel that covers the question: usually 2-4 experts, at most 5."),
});

interface PlanBody {
  question?: unknown;
  history?: unknown;
}

export default async (req: Request) => {
  try {
    checkPassword(req);
    const body = await readJson<PlanBody>(req);
    if (typeof body.question !== "string" || !body.question.trim()) throw new HttpError(400, "question is required.");
    if (body.question.length > 20_000) throw new HttpError(413, "The question is too long.");

    // Earlier panel answers in this conversation, so follow-up questions have context.
    const history = Array.isArray(body.history) ? body.history.slice(-3) : [];
    const earlier = history
      .filter((h): h is { question: string; answer: string } => typeof h?.question === "string" && typeof h?.answer === "string")
      .map((h) => `<earlier_round>\n<question>${h.question.slice(0, 4000)}</question>\n<panel_answer>${h.answer.slice(0, 8000)}</panel_answer>\n</earlier_round>`)
      .join("\n");

    const orch = TEAM.orchestrator;
    const response = await getClient().beta.messages.parse({
      model: MODEL_IDS[tierOf(orch.model)],
      max_tokens: 4000,
      system: [{ type: "text", text: orch.planSystem, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: `${earlier ? `${earlier}\n\n` : ""}<question>\n${body.question.trim()}\n</question>` }],
      output_config: { effort: "low", format: betaZodOutputFormat(PlanSchema) },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    });

    if (response.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined this question.");
    const plan = response.parsed_output;
    if (!plan) throw new HttpError(502, "The orchestrator didn't return a usable panel. Try again.");

    const seen = new Set<string>();
    const experts = plan.experts
      .filter((e) => TEAM.agents[e.agent] && !seen.has(e.agent) && seen.add(e.agent))
      .slice(0, MAX_PANEL)
      .map((e) => {
        const a = TEAM.agents[e.agent];
        return { agent: a.name, first: a.first, title: a.title, model: a.model, subQuestion: e.subQuestion };
      });
    if (experts.length === 0) throw new HttpError(502, "The orchestrator didn't pick any experts. Try rephrasing the question.");

    return Response.json({ framing: plan.framing, experts });
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/panel/plan", method: "POST" };
