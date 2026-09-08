import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const loadRoute = async () => {
  vi.resetModules();
  const cache = await import("next/cache");
  const route = await import("./route");
  return { POST: route.POST, revalidatePath: cache.revalidatePath };
};

const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/revalidate", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("POST /api/revalidate", () => {
  it("REVALIDATE_SECRET 미설정이면 503을 준다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "");
    const { POST } = await loadRoute();

    const response = await POST(request({ paths: ["/news"] }));

    expect(response.status).toBe(503);
  });

  it("시크릿이 틀리면 401을 주고 revalidatePath를 부르지 않는다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "correct-secret");
    const { POST, revalidatePath } = await loadRoute();

    const response = await POST(
      request({ paths: ["/news"] }, { authorization: "Bearer wrong-secret" }),
    );

    expect(response.status).toBe(401);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("Authorization 헤더가 없으면 401을 준다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "correct-secret");
    const { POST } = await loadRoute();

    const response = await POST(request({ paths: ["/news"] }));

    expect(response.status).toBe(401);
  });

  it("paths가 빈 배열이면 400을 준다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "correct-secret");
    const { POST } = await loadRoute();

    const response = await POST(
      request({ paths: [] }, { authorization: "Bearer correct-secret" }),
    );

    expect(response.status).toBe(400);
  });

  it("본문이 JSON이 아니면 400을 준다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "correct-secret");
    const { POST } = await loadRoute();
    const badRequest = new Request("http://localhost/api/revalidate", {
      method: "POST",
      headers: { authorization: "Bearer correct-secret" },
      body: "not json",
    });

    const response = await POST(badRequest);

    expect(response.status).toBe(400);
  });

  it("시크릿이 맞고 paths가 유효하면 각 경로를 재검증하고 200을 준다", async () => {
    vi.stubEnv("REVALIDATE_SECRET", "correct-secret");
    const { POST, revalidatePath } = await loadRoute();

    const response = await POST(
      request(
        { paths: ["/news", "/faq"] },
        { authorization: "Bearer correct-secret" },
      ),
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual({ revalidated: true, paths: ["/news", "/faq"] });
    expect(revalidatePath).toHaveBeenCalledWith("/news");
    expect(revalidatePath).toHaveBeenCalledWith("/faq");
    expect(revalidatePath).toHaveBeenCalledTimes(2);
  });
});
