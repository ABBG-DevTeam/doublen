import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Supabase가 미설정이면 `createClient()`가 throw한다(env.ts) — 그 경로를
 * 타지 않고 빈 배열로 폴백하는지가 A-2의 핵심 계약이다. 실제 조회
 * 성공/DB 에러 경로는 `e2e/news.spec.ts`가 로컬 Supabase로 검증한다.
 */
describe("getPublishedAnnouncements", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("Supabase 미설정이면 throw하지 않고 빈 배열을 준다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");

    const { getPublishedAnnouncements } = await import("./queries");

    await expect(getPublishedAnnouncements()).resolves.toEqual([]);
  });
});
