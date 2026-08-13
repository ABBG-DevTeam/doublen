import { expect, test } from "./fixtures/dismiss-popup";
import type { Page } from "@playwright/test";

/**
 * 모바일 네비 드로어(DESIGN.md `nav-drawer`).
 *
 * 스크림을 깔아 뒤 콘텐츠를 덮는 순간 이건 모달이고, 모달의 계약은 다섯
 * 개가 한 묶음이다 — Esc, 포커스 진입/복귀, 포커스 가두기, 스크롤 잠금,
 * 데스크톱 복귀. **마우스로 열고 닫는 것만 확인하면 전부 통과한다.**
 * 실제로 만들면서 포커스 진입이 조용히 실패하고 있었는데(아래), 눈으로는
 * 아무 이상이 없었다.
 *
 * `visibility`를 CSS 전환의 **지속시간**으로 다루면 열리는 첫 순간에 아직
 * `hidden`이고, 그 상태의 `.focus()`는 에러 없이 무시된다. 드로어는 멀쩡히
 * 열리고 Tab 가두기도 동작하므로, 키보드로 열었을 때 포커스가 햄버거에
 * 남는다는 것 하나만 틀린다. 지연으로 바꿔 고쳤고 여기서 지킨다.
 */
const openDrawer = async (page: Page, path = "/") => {
  await page.goto(path);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-nav")).toBeVisible();

  // `toBeVisible`은 전환이 시작되자마자 통과한다. 그대로 위치를 재면
  // 아직 미끄러지는 중인 좌표가 잡힌다(처음 이렇게 재서 오른쪽 끝이
  // 뷰포트보다 92px 밖에 있다고 나왔다). 밀려 들어오기가 끝날 때까지 기다린다.
  await page.waitForFunction(
    () =>
      getComputedStyle(document.getElementById("mobile-nav")!).transform ===
      "none",
  );
};

const activeInfo = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      inDrawer: document.getElementById("mobile-nav")?.contains(el) ?? false,
      label: el?.getAttribute("aria-label") ?? el?.id ?? el?.tagName ?? "",
    };
  });

test.describe("모바일 네비 드로어", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("스크림이 뒤 콘텐츠를 덮는다", async ({ page }) => {
    await openDrawer(page);

    const scrim = page.locator(".mobile-nav-scrim");
    await expect(scrim).toBeVisible();

    // 반투명이어야 한다 — 불투명하면 층이 아니라 새 페이지로 읽히고,
    // 너무 옅으면 덮었다는 신호가 안 된다.
    const alpha = await scrim.evaluate((el) => {
      const canvas = document.createElement("canvas");
      const cx = canvas.getContext("2d")!;
      cx.fillStyle = getComputedStyle(el).backgroundColor;
      cx.fillRect(0, 0, 1, 1);
      return cx.getImageData(0, 0, 1, 1).data[3] / 255;
    });
    expect(alpha).toBeGreaterThan(0.3);
    expect(alpha).toBeLessThan(0.9);
  });

  test("드로어가 오른쪽 끝에 붙고 화면을 다 덮지는 않는다", async ({
    page,
  }) => {
    await openDrawer(page);
    const box = await page.locator("#mobile-nav").boundingBox();
    const viewport = page.viewportSize()!;

    expect(box!.x + box!.width).toBeCloseTo(viewport.width, 0);
    expect(box!.y).toBe(0);
    expect(box!.height).toBeCloseTo(viewport.height, 0);
    // 스크림이 보일 자리가 남아 있어야 드로어로 읽힌다.
    expect(box!.width).toBeLessThan(viewport.width * 0.9);
  });

  test("CTA가 드로어 바닥에 붙어 있다", async ({ page }) => {
    await openDrawer(page);
    const drawer = page.locator("#mobile-nav");
    const cta = drawer.getByRole("link", { name: "Contact us" });
    const lastLink = drawer.getByRole("link", { name: "Global partnership" });

    const [drawerBox, ctaBox, linkBox] = await Promise.all([
      drawer.boundingBox(),
      cta.boundingBox(),
      lastLink.boundingBox(),
    ]);

    // 목록 아래에 있어야 한다 — 순서가 뒤집히면 구조가 깨진 것이다.
    expect(ctaBox!.y).toBeGreaterThan(linkBox!.y);

    // 그리고 목록 바로 밑이 아니라 **바닥**이어야 한다. 링크가 4개뿐이라
    // 목록에 붙여 두면 아래로 빈 공간이 크게 남아 pill이 떠 보였다.
    const gapBelow =
      drawerBox!.y + drawerBox!.height - (ctaBox!.y + ctaBox!.height);
    expect(gapBelow).toBeLessThan(32);
  });

  test("열면 포커스가 드로어 안으로 들어간다", async ({ page }) => {
    await openDrawer(page);
    expect(await activeInfo(page)).toMatchObject({ inDrawer: true });
  });

  test("Tab이 드로어를 벗어나지 않는다", async ({ page }) => {
    await openDrawer(page);

    // 링크 수보다 넉넉히 돌려 한 바퀴 이상 순환시킨다.
    for (let i = 0; i < 10; i += 1) {
      await page.keyboard.press("Tab");
      const info = await activeInfo(page);
      expect(info.inDrawer, `Tab ${i + 1}회 후 포커스가 ${info.label}`).toBe(
        true,
      );
    }
  });

  test("Shift+Tab도 드로어를 벗어나지 않는다", async ({ page }) => {
    await openDrawer(page);

    for (let i = 0; i < 10; i += 1) {
      await page.keyboard.press("Shift+Tab");
      expect(await activeInfo(page)).toMatchObject({ inDrawer: true });
    }
  });

  test("Esc로 닫고 포커스가 햄버거로 돌아온다", async ({ page }) => {
    await openDrawer(page);
    await page.keyboard.press("Escape");

    await expect(page.locator("#mobile-nav")).toBeHidden();
    expect(await activeInfo(page)).toMatchObject({ label: "Open menu" });
  });

  test("스크림을 누르면 닫힌다", async ({ page }) => {
    await openDrawer(page);
    // 드로어 반대쪽 — 확실히 스크림 위다.
    await page.mouse.click(20, 400);
    await expect(page.locator("#mobile-nav")).toBeHidden();
  });

  test("열려 있는 동안 뒤 페이지가 스크롤되지 않는다", async ({ page }) => {
    await openDrawer(page);
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).toBe("hidden");

    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).not.toBe("hidden");
  });

  test("데스크톱 폭으로 넓히면 닫히고 스크롤이 풀린다", async ({ page }) => {
    await openDrawer(page);
    // 드로어는 `lg:hidden`이라 그냥 사라지는데, 스크롤 잠금과 포커스 함정만
    // 남으면 페이지가 먹통이 된다.
    await page.setViewportSize({ width: 1280, height: 900 });

    await expect(page.locator("#mobile-nav")).toBeHidden();
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).not.toBe("hidden");
  });

  test("링크를 누르면 이동하고 드로어가 닫힌다", async ({ page }) => {
    await openDrawer(page);
    await page
      .locator("#mobile-nav")
      .getByRole("link", { name: "Global partnership" })
      .click();

    await expect(page).toHaveURL("/partnership");
    await expect(page.locator("#mobile-nav")).toBeHidden();
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).not.toBe("hidden");
  });

  test("닫혀 있으면 드로어 링크가 Tab 순서에 없다", async ({ page }) => {
    await page.goto("/");
    // `visibility: hidden`이라 보조기술과 포커스에서 빠져 있어야 한다.
    // 화면 밖으로 밀어두기만 하면 여기서 걸린다.
    await expect(page.locator("#mobile-nav")).toBeHidden();

    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press("Tab");
      expect(await activeInfo(page)).toMatchObject({ inDrawer: false });
    }
  });
});

test.describe("데스크톱에는 드로어가 없다", () => {
  test("스크림도 드로어도 보이지 않는다", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(page.locator(".mobile-nav-scrim")).toBeHidden();
  });
});
