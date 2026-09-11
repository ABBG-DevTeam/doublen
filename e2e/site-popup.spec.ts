import { expect, test } from "@playwright/test";

/**
 * 전역 팝업 모달 — 관리자가 발행한 `E2E Fixture Popup`을 첫 방문 시 보여주고,
 * 세션당 1회만 노출한다(A-5, A-10). `SitePopup`의 세부 동작(Esc·포커스·Tab
 * 가두기·스크롤 잠금)은 `site-popup.test.tsx`(Testing Library)가 이미
 * 검증했으므로, 여기서는 **실제 배포 환경에서 관리자가 발행한 데이터로
 * 뜨는지 + 세션 기억이 실제 브라우저 sessionStorage에서 동작하는지**만 본다.
 */
test("첫 방문에 관리자가 발행한 팝업이 뜨고, 닫으면 재방문에도 안 뜬다", async ({
  page,
}) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "E2E Fixture Popup" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Body of the fixture popup.")).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Learn more" }),
  ).toHaveAttribute("href", "/partnership");

  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();

  // 같은 세션(같은 탭)에서 다른 페이지로 이동해도 다시 뜨지 않는다.
  await page.goto("/about");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("Esc로 닫을 수 있다", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "E2E Fixture Popup" });
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
