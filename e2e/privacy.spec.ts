import { expect, test } from "./fixtures/dismiss-popup";

/**
 * /privacy — 관리자가 발행한 최신 버전을 보여준다(A-8, A-10). 발행된 버전이
 * 있는 지금은 코드 기본 문안(`DefaultPrivacyNotice`)이 아니라 이 버전이
 * 나와야 한다 — 폴백 쪽 검증은 `getLatestPrivacyVersion`의 유닛 테스트가
 * 이미 담당한다.
 */
test("관리자가 발행한 최신 버전을 rich-text로 보여준다", async ({ page }) => {
  await page.goto("/privacy");

  await expect(
    page.getByRole("heading", { name: "Our current privacy notice." }),
  ).toBeVisible();
  await expect(
    page.getByText("This is the fixture privacy notice body."),
  ).toBeVisible();

  // "Last updated"는 seed의 effective_date(2026-06-01)를 반영한다.
  await expect(page.getByText("Last updated June 1, 2026")).toBeVisible();

  // 폴백 문안(코드 기본 문구)은 뜨지 않는다.
  await expect(
    page.getByText("One form on this site collects personal data"),
  ).toHaveCount(0);

  // 회사 등록 정보 마감 밴드는 DB 버전 여부와 무관하게 항상 나온다.
  await expect(page.getByText("Who is responsible")).toBeVisible();
});
