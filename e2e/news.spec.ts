import { expect, test } from "./fixtures/dismiss-popup";

/**
 * /news — 관리자(double-n-admin)가 발행한 공지를 최신순으로 보여준다(A-3).
 * `supabase/seed.sql`의 `E2E Fixture Announcement` 두 건을 관리자가 이미
 * 발행해둔 것으로 취급해 검증한다 — "빈 상태"만 보던 것을 "실제로 관리자가
 * 쓴 콘텐츠가 뜨는지"로 넓힌다(2026-09-10, A-10).
 */
test("발행된 공지를 최신순으로 전체 본문까지 보여준다", async ({ page }) => {
  await page.goto("/news");

  const newest = page.getByRole("heading", {
    name: "E2E Fixture Announcement — Newest",
  });
  const older = page.getByRole("heading", {
    name: "E2E Fixture Announcement — Older",
  });
  await expect(newest).toBeVisible();
  await expect(older).toBeVisible();

  // 최신순 — Newest(2026-06-02)가 Older(2026-06-01)보다 먼저 나온다.
  const headingYs = await page
    .getByRole("heading", { level: 2 })
    .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().y));
  expect(headingYs[0]).toBeLessThan(headingYs[1]);

  // excerpt가 있는 쪽은 보이고, 본문 전체(rich-text)도 함께 렌더된다.
  await expect(
    page.getByText("A short excerpt for the newest fixture announcement."),
  ).toBeVisible();
  await expect(
    page.getByText("Body of the newest fixture announcement."),
  ).toBeVisible();

  // excerpt가 없는 쪽은 excerpt 문단 없이 본문만 나온다.
  await expect(
    page.getByText("Body of the older fixture announcement, with no excerpt."),
  ).toBeVisible();

  // "콘텐츠가 없다" 빈 상태 문구는 뜨지 않는다.
  await expect(page.getByText("No announcements yet.")).toHaveCount(0);
});

test("발행일이 사람이 읽는 형식으로 표시된다", async ({ page }) => {
  await page.goto("/news");
  // dateFormatter가 "June 2, 2026" 형태로 만든다(page.tsx의 Intl.DateTimeFormat).
  await expect(page.getByText("June 2, 2026")).toBeVisible();
  await expect(page.getByText("June 1, 2026")).toBeVisible();
});
