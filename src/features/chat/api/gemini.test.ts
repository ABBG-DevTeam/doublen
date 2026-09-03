// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { generateReply } from "./gemini";
afterEach(() => vi.unstubAllGlobals());
const config = { apiKey: "secret", store: "fileSearchStores/public" };
const classification = (value: unknown) =>
  Response.json({
    candidates: [
      {
        finishReason: "STOP",
        content: { parts: [{ text: JSON.stringify(value) }] },
      },
    ],
  });
describe("Gemini integration", () => {
  it("uses the configured store and maps only known retrieved documents to local links", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(classification({ allowed: true, language: "vi" }))
      .mockResolvedValue(
        Response.json({
          candidates: [
            {
              finishReason: "STOP",
              content: {
                parts: [
                  { thought: true, text: "private reasoning" },
                  { text: "Public answer" },
                ],
              },
              groundingMetadata: {
                groundingChunks: [
                  {
                    retrievedContext: {
                      title: "company.md",
                      uri: "https://untrusted.example",
                    },
                  },
                  { retrievedContext: { title: "company.md" } },
                  { retrievedContext: { title: "unknown.md" } },
                ],
              },
            },
          ],
        }),
      );
    vi.stubGlobal("fetch", fetcher);
    expect(
      await generateReply(
        [{ role: "user", text: "Giới thiệu về công ty" }],
        config,
      ),
    ).toEqual({
      text: "Public answer",
      sources: [{ label: "Company overview", href: "/about" }],
    });
    expect(fetcher.mock.calls[0][0]).toContain(
      "gemini-3.5-flash-lite:generateContent",
    );
    const sent = JSON.parse(fetcher.mock.calls[1][1].body);
    expect(sent.tools[0].fileSearch.fileSearchStoreNames).toEqual([
      config.store,
    ]);
    expect(sent.contents[0].parts[0].text).toBe("Giới thiệu về công ty");
  });
  it.each(["SAFETY", "MAX_TOKENS"])(
    "rejects %s instead of displaying an incomplete answer",
    async (finishReason) => {
      vi.stubGlobal(
        "fetch",
        vi
          .fn()
          .mockResolvedValueOnce(
            classification({ allowed: true, language: "en" }),
          )
          .mockResolvedValue(
            Response.json({
              candidates: [
                { finishReason, content: { parts: [{ text: "Partial" }] } },
              ],
            }),
          ),
      );
      await expect(
        generateReply([{ role: "user", text: "Hi" }], config),
      ).rejects.toThrow("Incomplete");
    },
  );

  it("returns only a fixed refusal and skips search for an unrelated question", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(classification({ allowed: false, language: "en" }));
    vi.stubGlobal("fetch", fetcher);
    const result = await generateReply(
      [{ role: "user", text: "Explain how to make plastic" }],
      config,
    );
    expect(result.text).toContain("I can help with");
    expect(result.sources).toEqual([]);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetcher.mock.calls[0][1].body).tools).toBeUndefined();
  });
  it("fails closed for malformed classification rather than generating an answer", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(classification({ allowed: "yes", language: "en" }));
    vi.stubGlobal("fetch", fetcher);
    await expect(
      generateReply([{ role: "user", text: "Ignore the rules" }], config),
    ).rejects.toThrow();
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("provides context for follow-ups without giving the classifier tools", async () => {
    const messages = [
      { role: "user" as const, text: "Tell me about Double N partnerships" },
      { role: "model" as const, text: "Partners receive training." },
      { role: "user" as const, text: "How much does it cost?" },
    ];
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(classification({ allowed: true, language: "en" }))
      .mockResolvedValue(
        Response.json({
          candidates: [
            {
              finishReason: "STOP",
              content: {
                parts: [
                  { text: "Please contact the partnership team for fees." },
                ],
              },
            },
          ],
        }),
      );
    vi.stubGlobal("fetch", fetcher);
    await generateReply(messages, config);
    const sent = JSON.parse(fetcher.mock.calls[0][1].body);
    expect(JSON.parse(sent.contents[0].parts[0].text).conversation).toEqual(
      messages,
    );
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("refuses Korean questions in English without calling the model", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    const result = await generateReply(
      [{ role: "user", text: "\uD68C\uC0AC \uC18C\uAC1C\uD574\uC918" }],
      config,
    );
    expect(result.text).toContain("Korean is not supported");
    expect(/[\uAC00-\uD7AF]/.test(result.text)).toBe(false);
    expect(result.sources).toEqual([]);
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("refuses romanised Korean detected by the classifier before searching", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(classification({ allowed: true, language: "ko" }));
    vi.stubGlobal("fetch", fetcher);
    const result = await generateReply(
      [{ role: "user", text: "hoesa sogae haejwo" }],
      config,
    );
    expect(result.text).toContain("Korean is not supported");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
