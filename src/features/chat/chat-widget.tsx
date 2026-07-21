"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { pillButton } from "@/shared/ui/pill-button";
import { CHAT_INPUT_LIMIT } from "./schema";
import { useChat } from "./use-chat";
import {
  getChatOpen,
  getServerChatOpen,
  setChatOpen,
  subscribeConversation,
} from "./conversation-store";

const QUESTIONS = [
  "What is Double N?",
  "What support do partners receive?",
  "How can I become a partner?",
];

export function ChatWidget() {
  const open = useSyncExternalStore(
    subscribeConversation,
    getChatOpen,
    getServerChatOpen,
  );
  const closeButton = useRef<HTMLButtonElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const { messages, input, setInput, busy, error, send, reset } = useChat();

  function closeChat() {
    setChatOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }

  useEffect(() => {
    if (open && transcript.current)
      transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [open, messages, busy, error]);

  return (
    <>
      <button
        ref={launcher}
        type="button"
        aria-label="Chat with Double N"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="double-n-chat"
        hidden={open}
        onClick={() => {
          setChatOpen(true);
          requestAnimationFrame(() => closeButton.current?.focus());
        }}
        className="bg-primary text-primary-foreground fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full border border-white shadow-lg hover:bg-black-elevated"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        >
          <path d="M20 11.5a8 8 0 0 1-8 8H5l-3 2v-10a9 9 0 0 1 18 0Z" />
          <path d="M7 10h8M7 14h5" />
        </svg>
      </button>
      <section
        role="dialog"
        aria-modal="false"
        hidden={!open}
        id="double-n-chat"
        aria-labelledby="chat-title"
        aria-describedby="chat-description"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            closeChat();
          }
        }}
        className="chat-dialog border-border bg-background text-foreground z-30 rounded-xl border shadow-lg"
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="border-border flex shrink-0 items-center justify-between gap-3 border-b p-5">
            <div>
              <h2 id="chat-title" className="text-body-md-strong">
                Double N assistant
              </h2>
              <p id="chat-description" className="text-body-sm text-body mt-1">
                Ask about our brand and partnerships.
              </p>
            </div>
            <button
              type="button"
              ref={closeButton}
              aria-label="Close chat"
              onClick={closeChat}
              className="hover:bg-muted flex size-11 shrink-0 items-center justify-center rounded-full"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="m5 5 10 10M15 5 5 15" />
              </svg>
            </button>
          </header>
          <div
            ref={transcript}
            role="log"
            aria-label="Chat messages"
            aria-live="polite"
            aria-relevant="additions"
            tabIndex={0}
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5"
          >
            <div className="bg-muted-softer text-body-md rounded-xl p-4">
              Hi, welcome to Double N. Ask me about our brand, operating
              support, or becoming a partner.
            </div>
            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2">
                {QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => {
                      transcript.current?.focus();
                      void send(question);
                    }}
                    className="border-border text-body-sm min-h-11 rounded-xl border px-4 py-3 text-left hover:bg-muted"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={message.role === "user" ? "ml-8" : "mr-3"}
              >
                <p className="text-body-sm text-body mb-1">
                  {message.role === "user" ? "You" : "Double N"}
                </p>
                <div
                  dir="auto"
                  className={`text-body-md whitespace-pre-wrap break-words rounded-xl p-4 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted-softer"}`}
                >
                  {message.text}
                </div>
                {!!message.sources?.length && (
                  <div className="text-body-sm mt-2">
                    <span className="text-body">Related pages:</span>
                    <ul className="mt-1 flex flex-wrap gap-x-4">
                      {message.sources.map((source) => (
                        <li key={source.href}>
                          <Link
                            href={source.href}
                            className="inline-block py-2 underline underline-offset-4"
                          >
                            {source.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <p role="status" className="text-body text-body-sm">
                Looking into your question…
              </p>
            )}
            {error && (
              <div role="alert" className="text-body-sm">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => void send("", true)}
                  className="mt-2 min-h-11 underline underline-offset-4"
                >
                  Try again
                </button>
              </div>
            )}
          </div>
          <div className="border-border shrink-0 border-t p-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                transcript.current?.focus();
                void send(input);
              }}
              className="flex gap-2"
            >
              <label className="sr-only" htmlFor="chat-input">
                Your message
              </label>
              <input
                id="chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={CHAT_INPUT_LIMIT}
                disabled={busy || !!error}
                autoComplete="off"
                placeholder="Ask us about Double N…"
                className="border-border text-body-md min-w-0 flex-1 rounded-xl border px-3 py-3 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || !!error || !input.trim()}
                className={pillButton("primary", "disabled:opacity-50")}
              >
                Send
              </button>
            </form>
            <div className="text-body-sm mt-2 flex items-center justify-between gap-3">
              <Link
                href="/partnership"
                className="inline-block py-2 underline underline-offset-4"
              >
                Contact our team
              </Link>
              <button
                type="button"
                disabled={busy || messages.length === 0}
                onClick={reset}
                className="min-h-11 underline underline-offset-4 disabled:opacity-50"
              >
                New chat
              </button>
            </div>
            <p className="text-body text-body-sm">
              AI answers may be incomplete. Messages are sent to Google Gemini.
              Please avoid sensitive information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
