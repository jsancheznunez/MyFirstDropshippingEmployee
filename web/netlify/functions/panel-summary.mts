// POST /api/panel/summary - step 3 of "Ask the whole team": the orchestrator merges the experts' briefs into one answer.
import type { Config } from "@netlify/functions";
import { TEAM, HttpError, checkPassword, errorResponse, readJson, streamClaude, tierOf } from "../../server/claude.mts";

interface Brief { agent?: unknown; text?: unknown; error?: unknown }
interface SummaryBody { question?: unknown; framing?: unknown; briefs?: unknown }

export default async (req: Request) => {
  try {
    checkPassword(req);
    const body = await readJson<SummaryBody>(req);
    if (typeof body.question !== "string" || !body.question.trim()) throw new HttpError(400, "question is required.");
    if (!Array.isArray(body.briefs) || body.briefs.length === 0 || body.briefs.length > 8) throw new HttpError(400, "briefs must list 1-8 expert briefs.");

    const briefs = (body.briefs as Brief[]).map((b) => {
      const agent = typeof b.agent === "string" ? TEAM.agents[b.agent] : undefined;
      if (!agent) throw new HttpError(400, "A brief names an unknown agent.");
      const who = `agent="${agent.name}" name="${agent.first}" role="${agent.title}"`;
      if (typeof b.error === "string" && b.error) return `<brief ${who} status="failed">${b.error.slice(0, 500)}</brief>`;
      if (typeof b.text !== "string" || !b.text.trim()) return `<brief ${who} status="empty"></brief>`;
      return `<brief ${who}>\n${b.text.slice(0, 12_000)}\n</brief>`;
    });

    const framing = typeof body.framing === "string" ? body.framing.slice(0, 2000) : "";
    const prompt = [
      `<user_question>\n${body.question.trim().slice(0, 20_000)}\n</user_question>`,
      framing ? `<your_framing>\n${framing}\n</your_framing>` : "",
      `<expert_briefs>\n${briefs.join("\n\n")}\n</expert_briefs>`,
      "Write the combined answer now.",
    ].filter(Boolean).join("\n\n");

    const orch = TEAM.orchestrator;
    return streamClaude({
      tier: tierOf(orch.model),
      system: orch.summarySystem,
      messages: [{ role: "user", content: prompt }],
      maxTokens: 5000,
      effort: "low",
    });
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/panel/summary", method: "POST" };
