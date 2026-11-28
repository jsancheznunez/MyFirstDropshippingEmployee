// One Netlify Function for all API routes, so a single rate-limit rule covers them
// (Netlify's free plan allows two code-based rate-limit rules per project).
//   POST /api/chat           talk to one expert, or get one expert's brief for a panel
//   POST /api/panel/plan     the orchestrator frames the question and picks the panel
//   POST /api/panel/summary  the orchestrator merges the briefs into one answer
import type { Config } from "@netlify/functions";
import { HttpError, checkPassword, errorResponse } from "../../server/claude.mts";
import { chat, plan, summary } from "../../server/handlers.mts";

const ROUTES: Record<string, (req: Request) => Promise<Response>> = {
  "/api/chat": chat,
  "/api/panel/plan": plan,
  "/api/panel/summary": summary,
};

export default async (req: Request) => {
  try {
    checkPassword(req);
    const handler = ROUTES[new URL(req.url).pathname.replace(/\/+$/, "")];
    if (!handler) throw new HttpError(404, "Not found.");
    return await handler(req);
  } catch (err) {
    return errorResponse(err);
  }
};

export const config: Config = {
  path: ["/api/chat", "/api/panel/plan", "/api/panel/summary"],
  method: "POST",
  // Per visitor (IP): at most 20 API calls in any 3 minutes. One team question uses up to 7 calls
  // (plan, up to 5 briefs, summary), so this allows normal use and stops scripted abuse.
  rateLimit: { windowLimit: 20, windowSize: 180, aggregateBy: ["ip", "domain"] },
};
