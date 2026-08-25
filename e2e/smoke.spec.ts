import { expect, test } from "./fixtures/dismiss-popup";

/**
 * 라우트 스모크. "빌드가 됐다"와 "페이지가 실제로 뜬다"는 다르다 — `"use server"`
 * 파일에서 객체를 export해 빌드는 통과하고 런타임에만 죽은 적이 있다
 * (CLAUDE.md ANTI-PATTERNS 2026-09-03). 그래서 전 라우트를 실제로 열어본다.
 *
 * 경로 목록을 여기 직접 적는 이유: `src/shared/constants/routes.test.ts`가
 * 상수 쪽(노출 링크에 페이지가 있는지)을 이미 검사하므로, 이쪽은 독립된
 * 목록으로 두어야 양쪽이 같이 틀리는 일이 없다.
 */
const PAGES = [
  { path: "/", heading: "Korean F&B brands, built to travel." },
  {
    path: "/about",
    heading: "We prove it in Korea before we take it anywhere else.",
  },
  { path: "/brands", heading: "BYEOKDOL GOPCHANG" },
  { path: "/system", heading: "The same playbook, twenty-seven times." },
  {
    path: "/partnership",
    heading: "We built the brand. You build the market.",
  },
  {
    path: "/news",
    heading: "What is happening at Double N Corporation.",
  },
  {
    path: "/faq",
    heading: "Common questions from prospective partners.",
  },
  { path: "/contact", heading: "Talk to the people who run it." },
] as const;

for (const { path, heading } of PAGES) {
  test(`${path} 가 렌더된다`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);

    // h1이 정확히 하나여야 한다 — 문서 개요가 깨지면 스크린리더 탐색이 무너진다.
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(heading);
    await expect(page).toHaveTitle(/Double N Corporation/);

    // 헤더/푸터가 모든 페이지에 붙는지 (레이아웃 회귀 감지)
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });
}

test("없는 경로는 디자인된 404를 보여준다", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);

  // Next 기본 404("This page could not be found")로 되돌아가지 않았는지 확인
  await expect(
    page.getByRole("heading", { name: "This page doesn't exist." }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
});

test("robots.txt와 sitemap.xml이 응답한다", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const { path } of PAGES) {
    expect(xml).toContain(path === "/" ? "<loc>" : path);
  }
});
