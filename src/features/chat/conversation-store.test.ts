import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  sessionStorage.clear();
  vi.resetModules();
});
describe("tab conversation", () => {
  it("restores open and closed panel state independently of New chat", async () => {
    const first = await import("./conversation-store");
    expect(first.getServerChatOpen()).toBe(false);
    first.setChatOpen(true);
    first.setConversation([]);
    vi.resetModules();
    const restored = await import("./conversation-store");
    expect(restored.getChatOpen()).toBe(true);
    restored.setChatOpen(false);
    vi.resetModules();
    expect((await import("./conversation-store")).getChatOpen()).toBe(false);
  });
  it("restores messages and sources after reload, and New chat removes them", async () => {
    const first = await import("./conversation-store");
    const messages = [
      { role: "user" as const, text: "Hello" },
      {
        role: "model" as const,
        text: "Welcome",
        sources: [{ label: "Company", href: "/about" as const }],
      },
    ];
    first.setConversation(messages);
    vi.resetModules();
    const reloaded = await import("./conversation-store");
    expect(reloaded.getServerConversation()).toEqual([]);
    expect(reloaded.getConversation()).toEqual(messages);
    reloaded.setConversation([]);
    vi.resetModules();
    expect((await import("./conversation-store")).getConversation()).toEqual(
      [],
    );
    expect(sessionStorage.getItem("dn-chat-conversation:v1")).toBeNull();
  });
  it("rejects tampered stored source URLs and broken role order", async () => {
    sessionStorage.setItem(
      "dn-chat-conversation:v1",
      JSON.stringify({
        version: 1,
        messages: [
          {
            role: "model",
            text: "Fake",
            sources: [{ label: "Unsafe", href: "javascript:alert(1)" }],
          },
        ],
      }),
    );
    expect((await import("./conversation-store")).getConversation()).toEqual(
      [],
    );
  });
  it("continues in memory when storage is unavailable", async () => {
    const store = await import("./conversation-store");
    const write = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Quota exceeded");
      });
    try {
      store.setConversation([{ role: "user", text: "Question" }]);
      expect(store.getConversation()).toEqual([
        { role: "user", text: "Question" },
      ]);
    } finally {
      write.mockRestore();
    }
  });
});
