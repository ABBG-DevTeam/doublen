// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { createApi, uploadSnapshot } from "./upload-chatbot-knowledge.mjs";

const reply = (value) => new Response(JSON.stringify(value));
const docs = [
  { name: "company.md", data: Buffer.from("Public company content") },
];

describe("knowledge upload", () => {
  it("rejects foreign upload hosts before sending the key", async () => {
    const fetcher = vi.fn();
    await expect(
      createApi("secret", fetcher)("https://example.com/upload"),
    ).rejects.toThrow("허용되지");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("does not expose remote error bodies or credentials", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response("secret-key", { status: 403 }));
    await expect(
      createApi("secret-key", fetcher)("/v1beta/fileSearchStores"),
    ).rejects.toThrow("HTTP 403");
    expect(fetcher.mock.calls[0][0].search).toBe("");
    expect(fetcher.mock.calls[0][1].headers["x-goog-api-key"]).toBe(
      "secret-key",
    );
  });

  it("waits for indexing and active counts before publishing the setting", async () => {
    const api = vi
      .fn()
      .mockResolvedValueOnce(reply({ name: "fileSearchStores/test" }))
      .mockResolvedValueOnce(
        new Response(null, {
          headers: {
            "x-goog-upload-url":
              "https://generativelanguage.googleapis.com/upload/session",
          },
        }),
      )
      .mockResolvedValueOnce(
        reply({ name: "fileSearchStores/test/upload/operations/job" }),
      )
      .mockResolvedValueOnce(reply({ done: true, response: {} }))
      .mockResolvedValueOnce(
        reply({ activeDocumentsCount: "0", pendingDocumentsCount: "1" }),
      )
      .mockResolvedValueOnce(
        reply({ activeDocumentsCount: "1", pendingDocumentsCount: "0" }),
      );
    const log = vi.fn();
    const wait = vi.fn();
    await expect(uploadSnapshot(docs, api, log, wait)).resolves.toBe(
      "fileSearchStores/test",
    );
    expect(api.mock.calls[3][0]).toBe(
      "/v1beta/fileSearchStores/test/upload/operations/job",
    );
    expect(api.mock.calls[2][1].body).toEqual(docs[0].data);
    expect(wait).toHaveBeenCalledTimes(2);
    expect(log).toHaveBeenLastCalledWith(
      "GEMINI_FILE_SEARCH_STORE=fileSearchStores/test",
    );
  });

  it("never publishes a ready setting when indexing fails", async () => {
    const api = vi
      .fn()
      .mockResolvedValueOnce(reply({ name: "fileSearchStores/test" }))
      .mockResolvedValueOnce(
        new Response(null, {
          headers: {
            "x-goog-upload-url":
              "https://generativelanguage.googleapis.com/upload/session",
          },
        }),
      )
      .mockResolvedValueOnce(
        reply({ done: true, error: { message: "private remote details" } }),
      );
    const log = vi.fn();
    await expect(uploadSnapshot(docs, api, log)).rejects.toThrow(
      "색인 작업 실패",
    );
    expect(log.mock.calls.flat().join("\n")).not.toContain(
      "GEMINI_FILE_SEARCH_STORE=",
    );
  });
});
