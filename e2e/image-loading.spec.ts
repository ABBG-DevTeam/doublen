import { expect, test } from "./fixtures/dismiss-popup";

/**
 * 사진이 로딩되는 동안 **빈 상자가 아니라 흐린 미리보기**가 보여야 한다.
 *
 * `image-placeholders.test.ts`는 생성물이 원본과 어긋나는 것을 잡지만,
 * 컴포넌트에서 `{...blurProps(src)}`가 빠지면 상수는 멀쩡한데 화면에는
 * 아무것도 안 뜬다. 그 경계를 여기서 본다 — 이미지 응답을 일부러 늦춰
 * 로딩 중 상태를 실제로 관찰한다.
 *
 * blur를 일부러 안 쓰는 자산은 `NO_BLUR_PLACEHOLDER`에 이유가 적혀 있다.
 */
const NO_BLUR = ["dish-hero.png"];

/** 최적화 이미지 응답을 늦춰 로딩 중 화면을 관찰 가능하게 만든다. */
const stallImages = async (
  page: import("@playwright/test").Page,
  ms: number,
) => {
  await page.route("**/_next/image**", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, ms));
    await route.continue();
  });
};

const photosOn = async (page: import("@playwright/test").Page) =>
  page.locator("img").evaluateAll((nodes) =>
    nodes.map((node) => ({
      src: (node.getAttribute("src") ?? "").replace(/.*url=%2F/, ""),
      hasBlur: getComputedStyle(node).backgroundImage !== "none",
      loaded: (node as HTMLImageElement).complete,
    })),
  );

for (const path of ["/", "/brands", "/contact"]) {
  test(`${path} — 로딩 중 사진에 흐린 플레이스홀더가 깔린다`, async ({
    page,
  }) => {
    await stallImages(page, 4000);
    await page.goto(path, { waitUntil: "domcontentloaded" });
    // lazy 이미지까지 관찰 대상에 들어오게 훑는다
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
    });
    await page.waitForTimeout(500);

    const photos = await photosOn(page);
    expect(photos.length, "사진이 하나도 없다").toBeGreaterThan(0);

    const missing = photos.filter(
      (p) => !p.loaded && !p.hasBlur && !NO_BLUR.some((n) => p.src.includes(n)),
    );
    expect(
      missing.map((p) => p.src),
      "로딩 중인데 흐린 플레이스홀더가 없다 — 컴포넌트에서 blurProps가 빠졌는지 확인",
    ).toEqual([]);
  });
}

test("플레이스홀더가 실제 사진으로 교체된다", async ({ page }) => {
  await page.goto("/brands", { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
  });
  await page.waitForTimeout(1200);

  const photos = await photosOn(page);
  // 로드가 끝나면 Next가 background-image를 지운다. 남아 있으면 사진이 안 떴다는 뜻이다.
  const stuck = photos.filter((p) => p.loaded && p.hasBlur);
  expect(
    stuck.map((p) => p.src),
    "로드가 끝났는데 흐린 상태로 남아 있다",
  ).toEqual([]);
});
