// POST /api/chat - talk to one expert, or get one expert's brief for a panel question.
import type { Config } from "@netlify/functions";
import { TEAM, HttpError, checkPassword, errorResponse, readJson, streamClaude, tierOf, validateMessages } from "../../server/claude.mts";

interface ChatBody {
  agent?: string;
  mode?: "chat" | "brief";
  messages?: unknown;
  // brief mode
  question?: string;
  framing?: string;
  subQuestion?: string;
}

const MAX_TEXT = 20_000;

function text(value: unknown, field: string, required = true): string {
  if (value === undefined && !required) return "";
  if (typeof value !== "string" || (required && !value.trim())) throw new HttpError(400, `${field} is required.`);
  if (value.length > MAX_TEXT) throw new HttpError(413, `${field} is too long.`);
  return value.trim();
}

export default async (req: Request) => {
  try {
    checkPassword(req);
    const body = await readJson<ChatBody>(req);
    const agent = typeof body.agent === "string" ? TEAM.agents[body.agent] : undefined;
    if (!agent) throw new HttpError(404, "Unknown agent.");
    const tier = tierOf(agent.model);

    if (body.mode === "brief") {
      const question = text(body.question, "question");
      const subQuestion = text(body.subQuestion, "subQuestion");
      const framing = text(body.framing, "framing", false);
      const prompt = [
        `${TEAM.orchestrator.first}, the panel orchestrator, has asked you for an independent brief. Other experts are answering their own sub-questions at the same time; you won't see their answers.`,
        `<user_question>\n${question}\n</user_question>`,
        framing ? `<framing>\n${framing}\n</framing>` : "",
        `<your_sub_question>\n${subQuestion}\n</your_sub_question>`,
        "Answer in your brief format, in at most about 350 words. Put the numbers and sources that matter in the brief; the orchestrator will merge it with the others.",
      ].filter(Boolean).join("\n\n");
      return streamClaude({ tier, system: agent.system, messages: [{ role: "user", content: prompt }], maxTokens: 3000, effort: "low" });
    }

    const messages = validateMessages(body.messages);
    return streamClaude({ tier, system: agent.system, messages, maxTokens: 6000, effort: "medium" });
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = { path: "/api/chat", method: "POST" };
