import { expect, test } from "./fixtures/dismiss-popup";

/**
 * /faq — 관리자가 발행한 FAQ를 `sort_order`대로 아코디언으로 보여준다(A-4).
 * `supabase/seed.sql`의 `E2E Fixture FAQ` 두 건을 검증한다(A-10).
 */
test("발행된 FAQ를 정해진 순서로 아코디언으로 보여준다", async ({ page }) => {
  await page.goto("/faq");

  const first = page.getByText("E2E Fixture FAQ — First");
  const second = page.getByText("E2E Fixture FAQ — Second");
  await expect(first).toBeVisible();
  await expect(second).toBeVisible();

  // sort_order 0이 1보다 먼저 나온다.
  const positions = await page
    .locator("summary")
    .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().y));
  expect(positions[0]).toBeLessThan(positions[1]);

  await expect(page.getByText("No questions published yet.")).toHaveCount(0);
});

test("질문을 누르면 답변이 펼쳐진다", async ({ page }) => {
  await page.goto("/faq");

  const answer = page.getByText("Answer to the first fixture FAQ.");
  await expect(answer).not.toBeVisible();

  await page.getByText("E2E Fixture FAQ — First").click();
  await expect(answer).toBeVisible();
});
