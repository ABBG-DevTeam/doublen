import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  limit: vi.fn(),
  select: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: async () => ({ from: mocks.from }),
}));

/**
 * `env.ts`는 import 시점에 `process.env`를 읽으므로, 설정 여부를 바꾸려면
 * `stubEnv` 뒤에 모듈을 다시 불러와야 한다(revalidate 라우트 테스트와 같은 방식).
 */
const load = async () => {
  vi.resetModules();
  return (await import("./keep-alive")).pingSupabase;
};

const configure = () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "anon-key");
};

beforeEach(() => {
  vi.clearAllMocks();
  mocks.from.mockReturnValue({ select: mocks.select });
  mocks.select.mockReturnValue({ limit: mocks.limit });
  mocks.limit.mockResolvedValue({ data: [], error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("pingSupabase", () => {
  it("Supabase 미설정이면 질의하지 않고 던진다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    const pingSupabase = await load();

    await expect(pingSupabase("test")).rejects.toThrow("설정되지 않아");
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("anon이 읽을 수 있는 테이블을 실제로 조회한다", async () => {
    configure();
    const pingSupabase = await load();

    await pingSupabase("test");

    // 테이블이 바뀌면 RLS 정책도 같이 확인해야 하므로 이름을 고정한다.
    expect(mocks.from).toHaveBeenCalledWith("faqs");
    expect(mocks.limit).toHaveBeenCalledWith(1);
  });

  it("행이 0건이어도 성공으로 본다", async () => {
    configure();
    mocks.limit.mockResolvedValue({ data: [], error: null });
    const pingSupabase = await load();

    await expect(pingSupabase("test")).resolves.toBeUndefined();
  });

  it("조회 실패를 삼키지 않고 라벨과 원인을 담아 던진다", async () => {
    // A-2 폴백(빈 배열 반환)을 여기까지 적용하면 일시정지를 감지할 수 없다.
    configure();
    mocks.limit.mockResolvedValue({
      data: null,
      error: { message: "Project is paused" },
    });
    const pingSupabase = await load();

    await expect(pingSupabase("daily/exec-1")).rejects.toThrow(
      /daily\/exec-1.*Project is paused/,
    );
  });
});
