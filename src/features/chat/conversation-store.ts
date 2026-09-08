import { z } from "zod";
import { chatReplySchema } from "./schema";

const KEY = "dn-chat-conversation:v1";
const OPEN_KEY = "dn-chat-open:v1";
let panelOpen: boolean | undefined;
const storedSchema = z.object({
  version: z.literal(1),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().min(1).max(6000),
        sources: chatReplySchema.shape.sources.optional(),
      }),
    )
    .refine((messages) =>
      messages.every(
        (message, index) =>
          message.role === (index % 2 === 0 ? "user" : "model"),
      ),
    ),
});
export type DisplayMessage = z.infer<typeof storedSchema>["messages"][number];
const EMPTY: DisplayMessage[] = [];
let current: DisplayMessage[] | undefined;
const listeners = new Set<() => void>();

export function subscribeConversation(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getServerConversation = () => EMPTY;
export const getServerChatOpen = () => false;

export function getChatOpen() {
  if (panelOpen !== undefined) return panelOpen;
  try {
    panelOpen = sessionStorage.getItem(OPEN_KEY) === "true";
  } catch {
    panelOpen = false;
  }
  return panelOpen;
}

export function setChatOpen(open: boolean) {
  panelOpen = open;
  try {
    sessionStorage.setItem(OPEN_KEY, String(open));
  } catch {
    /* Memory fallback. */
  }
  for (const listener of listeners) listener();
}

export function getConversation() {
  if (current) return current;
  current = EMPTY;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const result = storedSchema.safeParse(JSON.parse(raw));
      if (result.success) current = result.data.messages;
    }
  } catch {
    // Unavailable storage or malformed data must not prevent a new conversation.
  }
  return current;
}

export function setConversation(messages: DisplayMessage[]) {
  current = messages;
  try {
    if (messages.length)
      sessionStorage.setItem(KEY, JSON.stringify({ version: 1, messages }));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Private browsing / storage quota: retain the conversation in memory.
  }
  for (const listener of listeners) listener();
}
