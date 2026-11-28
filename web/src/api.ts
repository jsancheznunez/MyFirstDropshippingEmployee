import type { StreamEvent } from "./types";

const PASSWORD_KEY = "experts.password";

export class PasswordRequiredError extends Error {}

export function getPassword(): string {
  try { return localStorage.getItem(PASSWORD_KEY) ?? ""; } catch { return ""; }
}

export function setPassword(value: string): void {
  try { localStorage.setItem(PASSWORD_KEY, value); } catch { /* storage unavailable: password lasts for this page only */ }
  memoryPassword = value;
}

let memoryPassword = "";

function headers(): HeadersInit {
  const password = memoryPassword || getPassword();
  return { "content-type": "application/json", ...(password ? { "x-app-password": password } : {}) };
}

async function failure(res: Response): Promise<Error> {
  if (res.status === 401) return new PasswordRequiredError("Password required.");
  let message = `Request failed (${res.status}).`;
  try {
    const data = (await res.json()) as { error?: string };
    if (data.error) message = data.error;
  } catch {
    if (res.status === 404) message = "The API isn't available. Run the app with `netlify dev`, or deploy it to Netlify.";
    // Netlify's per-visitor rate limit answers before the function runs, without a JSON body.
    if (res.status === 429) message = "You're sending messages too quickly. Wait a couple of minutes and try again.";
  }
  return new Error(message);
}

export async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok) throw await failure(res);
  return (await res.json()) as T;
}

/** POSTs and reads the newline-delimited JSON event stream the functions return. */
export async function postStream(url: string, body: unknown, onEvent: (e: StreamEvent) => void, signal?: AbortSignal): Promise<void> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok || !res.body) throw await failure(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let sawEnd = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) !== -1) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const event = JSON.parse(line) as StreamEvent;
      if (event.t === "done" || event.t === "error") sawEnd = true;
      onEvent(event);
    }
  }
  if (!sawEnd) onEvent({ t: "error", v: "The connection closed before the answer finished. Try again." });
}
