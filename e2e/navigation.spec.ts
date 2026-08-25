import { expect, test } from "./fixtures/dismiss-popup";

/**
 * 헤더 내비게이션. 이 사이트에서 실제로 깨졌던 지점이라 테스트로 못 박는다 —
 * 페이지가 없는 `/news`가 링크돼 모든 화면에 404 링크가 떠 있었고,
 * 인라인 네비 브레이크포인트가 `md:`일 때 네비와 CTA 간격이 0px였다.
 *
 * 브레이크포인트는 `lg:`(1024px)다 — DESIGN.md "반응형 브레이크포인트" 참고.
 */
test.describe("데스크톱 (1280px)", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test("인라인 네비로 각 페이지에 이동한다", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("banner").getByRole("navigation");

    await nav.getByRole("link", { name: "About us" }).click();
    await expect(page).toHaveURL("/about");

    await nav.getByRole("link", { name: "Our brands" }).click();
    await expect(page).toHaveURL("/brands");

    await nav.getByRole("link", { name: "Global partnership" }).click();
    await expect(page).toHaveURL("/partnership");

    await page.goto("/");
    await nav.getByRole("link", { name: "News" }).click();
    await expect(page).toHaveURL("/news");

    await page.goto("/");
    await nav.getByRole("link", { name: "FAQ" }).click();
    await expect(page).toHaveURL("/faq");
  });

  test("Contact us CTA가 /contact로 간다", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Contact us" })
      .click();
    await expect(page).toHaveURL("/contact");
  });

  test("네비와 CTA가 겹치지 않는다", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("banner").getByRole("navigation");
    const cta = page
      .getByRole("banner")
      .getByRole("link", { name: "Contact us" });

    const navBox = await nav.boundingBox();
    const ctaBox = await cta.boundingBox();
    expect(navBox).not.toBeNull();
    expect(ctaBox).not.toBeNull();
    // 768px에서 이 값이 0이었다. 최소한의 숨 쉴 공간을 강제한다.
    expect(ctaBox!.x - (navBox!.x + navBox!.width)).toBeGreaterThan(24);
  });

  test("`lg:` 브레이크포인트 경계(1024px)에서도 네비가 한 줄로 유지되고 CTA와 겹치지 않는다", async ({
    page,
  }) => {
    // 네비 6개(News·FAQ 포함)를 넣고 처음 실측한 지점이 여기다 — 뷰포트가
    // 넓어질수록 여유가 생기므로, 위험은 항상 이 최소 경계에서 드러난다
    // (routes.ts의 NAV_ITEMS 주석 참고).
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("banner").getByRole("navigation");
    const cta = page
      .getByRole("banner")
      .getByRole("link", { name: "Contact us" });

    const ys = await nav
      .locator("a")
      .evaluateAll((nodes) =>
        nodes.map((n) => Math.round(n.getBoundingClientRect().y)),
      );
    expect(new Set(ys).size, "네비 항목이 모두 같은 줄에 있어야 한다").toBe(1);

    const navBox = await nav.boundingBox();
    const ctaBox = await cta.boundingBox();
    expect(navBox).not.toBeNull();
    expect(ctaBox).not.toBeNull();
    expect(ctaBox!.x - (navBox!.x + navBox!.width)).toBeGreaterThan(24);
  });

  test("햄버거 버튼은 보이지 않는다", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
  });
});

test.describe("모바일 (390px)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("햄버거로 메뉴를 열고 이동한다", async ({ page }) => {
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    // 여는 쪽은 햄버거, 닫는 쪽은 드로어 안의 별도 버튼이다. `aria-expanded`는
    // 드로어를 소유한 햄버거에 남는다 — 2026-09-08에 아코디언에서 드로어로
    // 바꾸면서 갈라졌다. 드로어 자체의 계약은 `e2e/nav-drawer.spec.ts`가 본다.
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("button", { name: "Close menu" }),
    ).toBeVisible();

    const menu = page.locator("#mobile-nav");
    await expect(menu).toBeVisible();

    await menu.getByRole("link", { name: "Global partnership" }).click();
    await expect(page).toHaveURL("/partnership");
    // 이동 후 메뉴가 닫혀 있어야 한다 (열린 채로 남으면 콘텐츠를 가린다)
    await expect(page.locator("#mobile-nav")).toBeHidden();
  });
});

/**
 * 현재 페이지 표시. 판정 로직 자체는 `routes.test.ts`가 단위로 검사하고,
 * 여기서는 **실제로 렌더된 헤더에 표시가 붙는지**를 본다 — 클라이언트
 * 컴포넌트에서 `usePathname`을 잘못 읽거나 표시자가 조건부 렌더에서 빠져도
 * lint·typecheck·build는 전부 통과한다.
 */
const NAV_PAGES = [
  { path: "/about", label: "About us" },
  { path: "/brands", label: "Our brands" },
  { path: "/system", label: "Our system" },
  { path: "/partnership", label: "Global partnership" },
  { path: "/news", label: "News" },
  { path: "/faq", label: "FAQ" },
] as const;

test.describe("현재 페이지 표시 — 데스크톱", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  for (const { path, label } of NAV_PAGES) {
    test(`${path} 에서는 ${label} 하나만 현재 페이지로 표시된다`, async ({
      page,
    }) => {
      await page.goto(path);
      const nav = page.getByRole("banner").getByRole("navigation");

      // 두 개가 동시에 켜지면 "지금 어디인가"라는 정보가 무의미해진다
      const current = nav.locator('a[aria-current="page"]');
      await expect(current).toHaveCount(1);
      await expect(current).toHaveText(label);

      // 색만으로 구분하지 않는다 — ember 표시자가 실제로 그려져야 한다
      await expect(current.locator("span[aria-hidden='true']")).toHaveCount(1);
    });
  }

  test("네비에 없는 페이지에서는 네비 항목이 현재로 표시되지 않는다", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("banner").getByRole("navigation");
    await expect(nav.locator('a[aria-current="page"]')).toHaveCount(0);
  });

  test("/contact 에서는 CTA가 현재 페이지로 표시된다", async ({ page }) => {
    await page.goto("/contact");
    const nav = page.getByRole("banner").getByRole("navigation");
    // 네비 항목은 아무것도 켜지지 않는다 (Contact는 NAV_ITEMS에 없다)
    await expect(nav.locator('a[aria-current="page"]')).toHaveCount(0);
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Contact us" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("페이지를 옮겨도 네비 라벨 위치가 흔들리지 않는다", async ({ page }) => {
    // 활성 항목만 굵어지면 라벨 폭이 변해 네비 전체가 밀린다 (DESIGN.md
    // nav-link-active — 그래서 굵기 대신 색+표시자로만 구분한다)
    const boxes: number[][] = [];
    for (const path of ["/", "/about", "/partnership"]) {
      await page.goto(path);
      const xs = await page
        .getByRole("banner")
        .getByRole("navigation")
        .locator("a")
        .evaluateAll((nodes) =>
          nodes.map((n) => Math.round(n.getBoundingClientRect().x)),
        );
      boxes.push(xs);
    }
    expect(boxes[1]).toEqual(boxes[0]);
    expect(boxes[2]).toEqual(boxes[0]);
  });
});

test.describe("현재 페이지 표시 — 모바일", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("모바일 메뉴에도 현재 페이지가 표시된다", async ({ page }) => {
    await page.goto("/system");
    await page.getByRole("button", { name: "Open menu" }).click();

    const menu = page.locator("#mobile-nav");
    const current = menu.locator('a[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText("Our system");
  });
});

test("네비게이션과 푸터에 죽은 링크가 없다", async ({ page, request }) => {
  await page.goto("/");

  const hrefs = await page
    .locator("header a, footer a")
    .evaluateAll((nodes) =>
      nodes
        .map((n) => n.getAttribute("href"))
        .filter((h): h is string => Boolean(h) && h!.startsWith("/")),
    );

  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of new Set(hrefs)) {
    const response = await request.get(href);
    expect(response.status(), `${href} 가 200이어야 한다`).toBe(200);
  }
});
