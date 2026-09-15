import { z } from "zod";

export const CHAT_INPUT_LIMIT = 2000;
export const chatRequestSchema = z
  .object({
    messages: z
      .array(
        z
          .object({
            role: z.enum(["user", "model"]),
            text: z.string().trim().min(1).max(6000),
          })
          .strict(),
      )
      .min(1)
      .max(13),
  })
  .strict()
  .superRefine(({ messages }, ctx) => {
    if (
      messages.at(-1)?.role !== "user" ||
      messages.some(
        (message, index) =>
          message.role !== (index % 2 === 0 ? "user" : "model") ||
          (message.role === "user" && message.text.length > CHAT_INPUT_LIMIT),
      )
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid conversation order or input length",
      });
    }
  });

export const chatReplySchema = z.object({
  text: z.string().min(1).max(6000),
  sources: z
    .array(
      z.object({
        label: z.string(),
        href: z.enum(["/about", "/brands", "/system", "/partnership", "/faq"]),
      }),
    )
    .max(5),
});
export type ChatMessage = z.infer<typeof chatRequestSchema>["messages"][number];
export type ChatReply = z.infer<typeof chatReplySchema>;
