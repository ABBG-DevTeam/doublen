import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("getPublishedFaqs", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("Supabase 미설정이면 throw하지 않고 빈 배열을 준다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");

    const { getPublishedFaqs } = await import("./queries");

    await expect(getPublishedFaqs()).resolves.toEqual([]);
  });
});
