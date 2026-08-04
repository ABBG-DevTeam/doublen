import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * `env.ts`는 import 시점에 검증하고 실패하면 throw한다. 그래서 케이스마다
 * 모듈을 새로 평가해야 한다.
 *
 * 여기서 고정하는 것은 **"빈 문자열 = 미설정"** 규칙이다. 두 곳이 이 동작에
 * 의존한다:
 * - 배포: Vercel에 환경변수를 만들어두고 값을 비워둔 것만으로 사이트 전체가
 *   죽으면 안 된다.
 * - E2E: `playwright.config.ts`가 Supabase 값을 빈 문자열로 덮어써서
 *   미설정 상태를 만든다. 이게 깨지면 e2e가 **프로덕션 문의함에 가짜 리드를
 *   쓴다.**
 */
async function loadEnv() {
  vi.resetModules();
  return import("./env");
}

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("env", () => {
  it("빈 문자열은 미설정으로 취급하고 throw하지 않는다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");

    const { isSupabaseConfigured, env } = await loadEnv();

    expect(isSupabaseConfigured).toBe(false);
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBeUndefined();
  });

  it("값이 채워져 있으면 설정된 것으로 본다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      "sb_publishable_example",
    );

    const { isSupabaseConfigured } = await loadEnv();

    expect(isSupabaseConfigured).toBe(true);
  });

  it("URL 형식이 틀리면 조용히 넘어가지 않고 즉시 실패한다", async () => {
    // 오타 난 URL이 미설정으로 흘러가면 폼이 이유 없이 이메일 폴백으로
    // 돌아서 원인을 못 찾는다. "없음"과 "틀림"은 다르게 다룬다.
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "htp:/oops");
    vi.stubEnv(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      "sb_publishable_example",
    );

    await expect(loadEnv()).rejects.toThrow(/환경 변수 형식 오류/);
  });

  it("SITE_URL이 없으면 기본값을 쓴다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    const { SITE_URL } = await loadEnv();

    expect(SITE_URL).toMatch(/^https:\/\//);
  });

  it("REVALIDATE_SECRET이 없으면 재검증 엔드포인트가 미설정 상태다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "");

    const { isRevalidateConfigured } = await loadEnv();

    expect(isRevalidateConfigured).toBe(false);
  });

  it("비밀값 성격의 키에는 NEXT_PUBLIC_ 접두사가 붙지 않는다", async () => {
    // 접두사가 붙으면 Next가 빌드 시 브라우저 번들에 그대로 인라인한다
    // (CLAUDE.md §4 DENY를 기계로 막는 센서, double-n-admin과 동일한 패턴).
    const { ENV_KEYS } = await loadEnv();
    const secretLikeKeys = ENV_KEYS.filter((key) =>
      /SECRET|TOKEN|PASSWORD/i.test(key),
    );

    expect(secretLikeKeys.length).toBeGreaterThan(0);
    for (const key of secretLikeKeys) {
      expect(key.startsWith("NEXT_PUBLIC_")).toBe(false);
    }
  });
});
