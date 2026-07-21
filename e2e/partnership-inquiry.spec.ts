import { expect, test } from "./fixtures/dismiss-popup";

/**
 * 파트너십 문의 폼 — 이 사이트의 핵심 전환 경로다(DESIGN.md 컴포넌트 우선순위 #1).
 * 여기가 조용히 깨지면 사이트의 존재 이유가 사라지는데, 실제로 그런 적이 있다:
 * `"use server"` 파일이 async 함수가 아닌 값을 export해 빌드·타입체크·린트를
 * 전부 통과하고 **폼 페이지만 런타임에 죽었다**(CLAUDE.md ANTI-PATTERNS).
 * 브라우저에서 실제로 제출해봐야만 잡히는 종류라 E2E로 고정한다.
 *
 * 로컬 Supabase(관리자와 같은 인스턴스, playwright.config.ts 참고)에 실제로
 * 쓴다 — 성공 메시지가 정상 응답이다(2026-09-10, A-10).
 */
test.describe("문의 폼", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/partnership");
  });

  test("모집 시장과 광역 지역을 함께 제공한다", async ({ page }) => {
    const select = page.getByLabel("Target market");
    await expect(select).toBeVisible();

    const groups = await select
      .locator("optgroup")
      .evaluateAll((nodes) =>
        nodes.map((n) => (n as HTMLOptGroupElement).label),
      );
    expect(groups).toEqual(["Markets we're opening", "Other regions"]);

    // 한국은 의도적으로 제외돼 있다 — 본사가 직접 운영하는 본진이다.
    const options = await select
      .locator("option")
      .evaluateAll((nodes) => nodes.map((n) => n.textContent?.trim()));
    expect(options).toContain("Vietnam");
    expect(options).toContain("Southeast Asia");
    expect(options).not.toContain("South Korea");
  });

  test("빈 폼을 제출하면 필드별 에러가 뜬다", async ({ page }) => {
    await page
      .getByRole("button", { name: "Request partnership brief" })
      .click();

    // 플레이스홀더가 disabled라 market은 null로 넘어온다 — zod 기본 메시지가
    // 새어나가지 않고 우리가 쓴 문구가 나와야 한다(ANTI-PATTERNS 2026-09-03).
    await expect(page.getByText("Please select a market.")).toBeVisible();
    await expect(page.getByText("Work email is required.")).toBeVisible();
    await expect(page.getByText(/expected string, received null/)).toHaveCount(
      0,
    );

    // 색상만으로 에러를 알리지 않는다 (CLAUDE.md §24)
    await expect(page.getByLabel("Target market")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("이메일 형식이 틀리면 거부한다", async ({ page }) => {
    await page.getByLabel("Target market").selectOption("Southeast Asia");
    await page.getByLabel("Work email").fill("not-an-email");
    await page
      .getByRole("button", { name: "Request partnership brief" })
      .click();

    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  });

  test("정상 입력은 Server Action까지 도달해 로컬 DB에 저장된다", async ({
    page,
  }) => {
    await page.getByLabel("Target market").selectOption("Vietnam");
    await page.getByLabel("Company (optional)").fill("Example Holdings");
    await page.getByLabel("Work email").fill("partner@example.com");
    await page
      .getByLabel("Message (optional)")
      .fill("We operate 40 restaurants in Ho Chi Minh City.");

    await page
      .getByRole("button", { name: "Request partnership brief" })
      .click();

    // e2e 서버는 로컬 Supabase에 붙으므로(playwright.config.ts) 성공
    // 메시지가 **유일한** 정상 응답이다.
    await expect(page.getByText("Thank you.")).toBeVisible({
      timeout: 15_000,
    });

    // 이메일 폴백이 떴다면 로컬 Supabase 연결이 끊긴 것이다 — `supabase
    // start`가 떠 있는지, playwright.config.ts의 env 값이 맞는지 확인할 것.
    await expect(page.getByText(/isn't connected yet/)).toHaveCount(0);

    // 검증 에러가 함께 뜨면 안 된다
    await expect(page.getByText("Please select a market.")).toHaveCount(0);
  });
});
