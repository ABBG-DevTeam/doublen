import { chatRequestSchema } from "@/features/chat/schema";
import { getChatConfig } from "@/features/chat/api/config";
import { generateReply } from "@/features/chat/api/gemini";
import { allowChatRequest } from "@/features/chat/api/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 60;
const MAX_BODY = 40_000;
const reply = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...(status === 429 ? { "Retry-After": "60" } : {}),
    },
  });

export async function POST(request: Request) {
  // Origin validation reduces browser abuse; it is not authentication for this public endpoint.
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return reply({ error: "Request not allowed." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply({ error: "JSON required." }, 415);
  const config = getChatConfig();
  if (!config)
    return reply(
      {
        error:
          "Chat is temporarily unavailable. Please use the partnership form.",
      },
      503,
    );
  const identity =
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim()
      .slice(0, 100) ?? "unknown";
  if (!allowChatRequest(identity))
    return reply(
      { error: "Too many messages. Please wait a minute and try again." },
      429,
    );
  if (Number(request.headers.get("content-length")) > MAX_BODY)
    return reply({ error: "Message is too large." }, 413);

  const reader = request.body?.getReader();
  if (!reader) return reply({ error: "A message is required." }, 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) {
        await reader.cancel();
        return reply({ error: "Message is too large." }, 413);
      }
      chunks.push(value);
    }
  } catch {
    return reply({ error: "Could not read the message." }, 400);
  } finally {
    reader.releaseLock();
  }
  let body: unknown;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply({ error: "Invalid message." }, 400);
  }
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success)
    return reply({ error: "Please shorten your message and try again." }, 400);
  try {
    return reply(
      await generateReply(parsed.data.messages, config, request.signal),
    );
  } catch {
    return reply(
      {
        error:
          "Unable to answer right now. Please try again or contact our team.",
      },
      502,
    );
  }
}
