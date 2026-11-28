// Shared server code for the Netlify Functions. Runs only on Netlify, never in the browser.
import Anthropic from "@anthropic-ai/sdk";
import type {} from "@netlify/functions"; // declares the Netlify global (Netlify.env)
import { timingSafeEqual } from "node:crypto";
import team from "./generated/team.json" with { type: "json" };

export type ModelTier = "opus" | "sonnet" | "haiku";
export type Effort = "low" | "medium" | "high";

// The agent files choose a tier; these are the current model IDs for each tier.
export const MODEL_IDS: Record<ModelTier, string> = {
  opus: "claude-opus-5-5",
  sonnet: "claude-sonnet-5-5",
  haiku: "claude-haiku-5-5",
};

// Server-side refusal fallbacks (beta) are available for Opus 5.5 and Sonnet 5.5, not Haiku 5.5.
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

// Netlify stops synchronous and streaming functions after 60 s. Stop the model a little earlier so the
// browser gets a clean message instead of a cut connection.
const DEADLINE_MS = 54_000;

export interface TeamAgent { name: string; first: string; title: string; model: string; system: string }
export interface DemoLimits {
  maxUserChars: number;
  maxMessages: number;
  maxTokens: { chat: number; brief: number; plan: number; summary: number };
  effort: Effort;
}
export const TEAM = team as unknown as {
  generatedAt: string;
  /** Present only in the public demo build (DEMO_MODE=true). */
  demo: DemoLimits | null;
  orchestrator: { name: string; first: string; model: string; planSystem: string; summarySystem: string };
  agents: Record<string, TeamAgent>;
};
export const DEMO = TEAM.demo;

export const MAX_BODY_BYTES = DEMO ? 120_000 : 600_000;
const MAX_MESSAGES = DEMO?.maxMessages ?? 60;
export const MAX_USER_CHARS = DEMO?.maxUserChars ?? 20_000;

/** Answer length and effort per request type; the demo uses smaller, cheaper settings. */
export function budget(kind: "chat" | "brief" | "plan" | "summary", full: { maxTokens: number; effort: Effort }) {
  return DEMO ? { maxTokens: DEMO.maxTokens[kind], effort: DEMO.effort } : full;
}

/** Server-side refusal fallbacks (beta) for Opus 5.5 and Sonnet 5.5; Haiku 5.5 has none. */
export function fallbackParams(tier: ModelTier) {
  return tier === "haiku" ? {} : { betas: [FALLBACK_BETA], fallbacks: "default" as const };
}

export function tierOf(model: string): ModelTier {
  return model === "opus" || model === "haiku" ? model : "sonnet";
}

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function jsonError(status: number, message: string): Response {
  return Response.json({ error: message }, { status });
}

/** Turns any thrown error into a JSON error response the UI can show. */
export function errorResponse(err: unknown): Response {
  if (err instanceof HttpError) return jsonError(err.status, err.message);
  const apiErr = describeApiError(err);
  return jsonError(apiErr.status, apiErr.message);
}

export function describeApiError(err: unknown): { status: number; message: string } {
  if (err instanceof Anthropic.AuthenticationError) return { status: 500, message: "The Claude API rejected the API key. Check ANTHROPIC_API_KEY in Netlify and redeploy." };
  if (err instanceof Anthropic.PermissionDeniedError) return { status: 500, message: "The API key doesn't have access to this model." };
  if (err instanceof Anthropic.RateLimitError) return { status: 429, message: "The Claude API rate limit was reached. Wait a minute and try again." };
  if (err instanceof Anthropic.BadRequestError) {
    // In the public demo, don't show API details; the usual cause is the demo's spend limit.
    if (DEMO) return { status: 503, message: "The demo can't answer right now. It may have reached its usage budget. Please try again later." };
    return { status: 400, message: `The Claude API rejected the request: ${err.message}` };
  }
  if (err instanceof Anthropic.APIError) return { status: 502, message: `The Claude API returned an error (${err.status ?? "network"}). Try again.` };
  console.error(err);
  return { status: 500, message: "Something went wrong on the server. Check the function logs in Netlify." };
}

let client: Anthropic | null = null;
export function getClient(): Anthropic {
  const apiKey = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) throw new HttpError(500, "ANTHROPIC_API_KEY is not set. Add it in Netlify under Site configuration > Environment variables (scope: Functions), then redeploy.");
  client ??= new Anthropic({ apiKey, timeout: 58_000, maxRetries: 1 });
  return client;
}

/** Optional shared password: if APP_PASSWORD is set in Netlify, every request must send it. */
export function checkPassword(req: Request): void {
  const expected = Netlify.env.get("APP_PASSWORD");
  if (!expected) return;
  const given = req.headers.get("x-app-password") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new HttpError(401, "Password required.");
}

export async function readJson<T>(req: Request): Promise<T> {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) throw new HttpError(413, "The conversation is too long. Start a new chat.");
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new HttpError(400, "The request body isn't valid JSON.");
  }
}

/**
 * Validates the chat history sent by the browser. User turns are text. Assistant turns are the content
 * blocks the API returned earlier, echoed back unchanged (thinking blocks must not be stripped or edited).
 */
export function validateMessages(raw: unknown): Anthropic.Beta.Messages.BetaMessageParam[] {
  if (!Array.isArray(raw) || raw.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  if (raw.length > MAX_MESSAGES) throw new HttpError(413, "The conversation is too long. Start a new chat.");
  return raw.map((m, i): Anthropic.Beta.Messages.BetaMessageParam => {
    if (typeof m !== "object" || m === null) throw new HttpError(400, `Message ${i} is invalid.`);
    const { role, content } = m as { role?: unknown; content?: unknown };
    if (role === "user") {
      if (typeof content !== "string" || !content.trim()) throw new HttpError(400, `Message ${i} must be non-empty text.`);
      if (content.length > MAX_USER_CHARS) throw new HttpError(413, `Message ${i} is longer than ${MAX_USER_CHARS} characters.`);
      return { role: "user", content };
    }
    if (role === "assistant") {
      if (typeof content === "string") return { role: "assistant", content };
      if (Array.isArray(content) && content.every((b) => typeof b === "object" && b !== null && typeof (b as { type?: unknown }).type === "string")) {
        return { role: "assistant", content: content as Anthropic.Beta.Messages.BetaContentBlockParam[] };
      }
    }
    throw new HttpError(400, `Message ${i} has an invalid role or content.`);
  }).map((m, i, all) => {
    if (i === 0 && m.role !== "user") throw new HttpError(400, "The conversation must start with a user message.");
    if (i === all.length - 1 && m.role !== "user") throw new HttpError(400, "The last message must be from the user.");
    return m;
  });
}

interface StreamOptions {
  tier: ModelTier;
  system: string;
  messages: Anthropic.Beta.Messages.BetaMessageParam[];
  maxTokens: number;
  effort: Effort;
}

/**
 * Calls Claude with streaming and returns a Response whose body is newline-delimited JSON events:
 *   {"t":"text","v":"..."}      a chunk of the answer
 *   {"t":"notice","v":"..."}    something the user should know (model switch, time limit)
 *   {"t":"done", ...}           final stop reason, model, usage and the assistant content to echo back next turn
 *   {"t":"error","v":"..."}     the request failed
 */
export function streamClaude(opts: StreamOptions): Response {
  const anthropic = getClient();
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: Record<string, unknown>) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      let timedOut = false;
      const stream = anthropic.beta.messages.stream({
        model: MODEL_IDS[opts.tier],
        max_tokens: opts.maxTokens,
        // The system prompt is large and identical on every turn, so cache it.
        system: [{ type: "text", text: opts.system, cache_control: { type: "ephemeral" } }],
        messages: opts.messages,
        output_config: { effort: opts.effort },
        ...fallbackParams(opts.tier),
      });
      const timer = setTimeout(() => { timedOut = true; stream.abort(); }, DEADLINE_MS);
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ t: "text", v: event.delta.text });
          } else if (event.type === "content_block_start" && event.content_block.type === "fallback") {
            send({ t: "notice", v: "The first model declined part of this request, so a fallback model finished the answer." });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ t: "notice", v: "The model declined to answer this request." });
        if (final.stop_reason === "max_tokens") send({ t: "notice", v: "The answer reached its length limit. Ask a follow-up to continue." });
        send({ t: "done", stop: final.stop_reason, model: final.model, usage: final.usage, content: final.content });
      } catch (err) {
        if (timedOut) {
          send({ t: "notice", v: "Stopped at Netlify's 60-second function limit. Ask a narrower question or a follow-up to continue." });
          send({ t: "done", stop: "time_limit", content: null });
        } else {
          send({ t: "error", v: describeApiError(err).message });
        }
      } finally {
        clearTimeout(timer);
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
  });
}

export { Anthropic };
