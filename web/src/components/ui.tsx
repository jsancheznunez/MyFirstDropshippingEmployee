import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ModelTier } from "../types";

const MODEL_LABEL: Record<ModelTier, string> = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };

export function ModelPill({ model }: { model: ModelTier }) {
  return <span className={`model-pill m-${model}`} title={`Runs on Claude ${MODEL_LABEL[model]}`}>{MODEL_LABEL[model]}</span>;
}

export function Avatar({ name, model, size = "md" }: { name: string; model: ModelTier; size?: "sm" | "md" | "lg" }) {
  return <span className={`avatar a-${size} m-${model}`} aria-hidden="true">{name.slice(0, 1)}</span>;
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
          table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export function Composer({ placeholder, disabled, onSend, seed, onSeedUsed, maxLength }: {
  placeholder: string;
  disabled: boolean;
  onSend: (text: string) => void;
  seed?: string;
  onSeedUsed?: () => void;
  maxLength?: number;
}) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (seed) {
      setValue(seed);
      onSeedUsed?.();
      ref.current?.focus();
    }
  }, [seed, onSeedUsed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [value]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form className="composer" onSubmit={submit}>
      <label htmlFor="composer-input" className="sr-only">Your message</label>
      <textarea
        id="composer-input"
        ref={ref}
        rows={1}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        maxLength={maxLength}
      />
      <button type="submit" className="send" disabled={disabled || !value.trim()}>{disabled ? "Working…" : "Send"}</button>
    </form>
  );
}

export function PasswordDialog({ onSubmit, onCancel }: { onSubmit: (password: string) => void; onCancel: () => void }) {
  const [value, setValue] = useState("");
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pw-title">
      <form className="dialog" onSubmit={(e) => { e.preventDefault(); if (value) onSubmit(value); }}>
        <h2 id="pw-title">Password required</h2>
        <p>This app is protected with a password (the <code>APP_PASSWORD</code> setting in Netlify). Enter it to talk to your experts.</p>
        <label htmlFor="pw-input">Password</label>
        <input id="pw-input" type="password" autoFocus value={value} onChange={(e) => setValue(e.target.value)} />
        <div className="dialog-actions">
          <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" disabled={!value}>Unlock</button>
        </div>
      </form>
    </div>
  );
}

export function DemoNoticeDialog({ notice, onAccept }: { notice: string; onAccept: () => void }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <div className="dialog">
        <p className="eyebrow">Public demo</p>
        <h2 id="demo-title">Before you start</h2>
        <p>{notice}</p>
        <div className="dialog-actions">
          <button type="submit" onClick={onAccept} autoFocus>I understand</button>
        </div>
      </div>
    </div>
  );
}

export function DemoBanner() {
  return (
    <p className="demo-banner" role="note">
      <strong>Public demo.</strong> AI-generated general information, not professional advice. Don't share personal or confidential details.
    </p>
  );
}

export function Notices({ notices }: { notices?: string[] }) {
  if (!notices?.length) return null;
  return <ul className="notices">{notices.map((n, i) => <li key={i}>{n}</li>)}</ul>;
}
