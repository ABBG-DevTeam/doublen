import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { pickActivePopups } from "./queries";

const row = (
  overrides: Partial<{
    id: string;
    starts_at: string | null;
    ends_at: string | null;
  }> = {},
) => ({
  id: "popup-1",
  title: "Grand opening",
  body_html: "<p>Join us</p>",
  link_url: null,
  link_label: null,
  starts_at: null,
  ends_at: null,
  ...overrides,
});

const NOW = new Date("2026-06-15T00:00:00Z").getTime();

describe("pickActivePopups", () => {
  it("기간 제한이 없으면 항상 노출한다", () => {
    expect(pickActivePopups([row()], NOW)).toHaveLength(1);
  });

  it("시작일 이전이면 노출하지 않는다", () => {
    const future = row({ starts_at: "2026-07-01T00:00:00Z" });
    expect(pickActivePopups([future], NOW)).toHaveLength(0);
  });

  it("종료일 이후면 노출하지 않는다", () => {
    const past = row({ ends_at: "2026-06-01T00:00:00Z" });
    expect(pickActivePopups([past], NOW)).toHaveLength(0);
  });

  it("시작일과 종료일 사이면 노출한다", () => {
    const active = row({
      starts_at: "2026-06-01T00:00:00Z",
      ends_at: "2026-07-01T00:00:00Z",
    });
    expect(pickActivePopups([active], NOW)).toHaveLength(1);
  });

  it("후보가 여럿이면 활성인 것을 모두, 정렬 순서(최신 발행 우선) 그대로 준다", () => {
    const newest = row({ id: "newest" });
    const older = row({ id: "older" });
    expect(pickActivePopups([newest, older], NOW).map((r) => r.id)).toEqual([
      "newest",
      "older",
    ]);
  });

  it("일부만 활성이면 활성인 것만 남긴다", () => {
    const active = row({ id: "active" });
    const notYet = row({ id: "not-yet", starts_at: "2026-07-01T00:00:00Z" });
    const ended = row({ id: "ended", ends_at: "2026-06-01T00:00:00Z" });
    expect(
      pickActivePopups([active, notYet, ended], NOW).map((r) => r.id),
    ).toEqual(["active"]);
  });

  it("활성 후보가 없으면 빈 배열을 준다", () => {
    const notYet = row({ starts_at: "2026-07-01T00:00:00Z" });
    const ended = row({ ends_at: "2026-06-01T00:00:00Z" });
    expect(pickActivePopups([notYet, ended], NOW)).toEqual([]);
  });

  it("행이 없으면 빈 배열을 준다", () => {
    expect(pickActivePopups([], NOW)).toEqual([]);
  });
});

describe("getActivePopups", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("Supabase 미설정이면 throw하지 않고 빈 배열을 준다", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");

    const { getActivePopups } = await import("./queries");

    await expect(getActivePopups()).resolves.toEqual([]);
  });
});
