"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CHAT_INPUT_LIMIT, chatReplySchema } from "./schema";
import {
  getConversation,
  getServerConversation,
  setConversation,
  subscribeConversation,
} from "./conversation-store";

export function useChat() {
  const messages = useSyncExternalStore(
    subscribeConversation,
    getConversation,
    getServerConversation,
  );
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);

  async function send(text: string, retry = false) {
    const clean = text.trim();
    if (
      controller.current ||
      (!retry && (!clean || clean.length > CHAT_INPUT_LIMIT))
    )
      return;
    const next = retry
      ? messages
      : [...messages, { role: "user" as const, text: clean }];
    if (retry && next.at(-1)?.role !== "user") return;
    setConversation(next);
    setInput("");
    setError("");
    setBusy(true);
    const abort = new AbortController();
    controller.current = abort;
    const timeout = setTimeout(() => abort.abort(), 55_000);
    try {
      const history = next.slice(-13).map(({ role, text }) => ({ role, text }));
      // UTF-8 size matters for Korean and other multibyte languages too.
      while (
        history.length > 1 &&
        new TextEncoder().encode(JSON.stringify({ messages: history })).length >
          38_000
      ) {
        history.splice(0, 2);
      }
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Keep the six latest full exchanges and the current question.
        body: JSON.stringify({ messages: history }),
        signal: abort.signal,
      });
      if (!response.ok)
        throw new Error(
          response.status === 429
            ? "Too many messages. Please wait a minute before trying again."
            : "Unable to answer right now. Please try again or contact our team.",
        );
      const answer = chatReplySchema.parse(await response.json());
      setConversation([...next, { role: "model", ...answer }]);
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message.startsWith("Too many")
          ? cause.message
          : "Unable to answer right now. Please try again or contact our team.",
      );
    } finally {
      clearTimeout(timeout);
      controller.current = null;
      setBusy(false);
    }
  }

  function reset() {
    if (controller.current) return;
    setConversation([]);
    setError("");
    setInput("");
  }
  const interrupted = !busy && messages.at(-1)?.role === "user";
  return {
    messages,
    input,
    setInput,
    busy,
    error:
      error ||
      (interrupted
        ? "The previous answer was interrupted. Please try again."
        : ""),
    send,
    reset,
  };
}
