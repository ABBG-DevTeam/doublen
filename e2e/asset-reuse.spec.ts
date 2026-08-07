import { expect, test } from "./fixtures/dismiss-popup";

/**
 * **실제로 겪은 실패에서 나온 센서다.**
 *
 * 고객사 사진이 9장뿐이라 페이지를 만들 때마다 있는 사진을 돌려썼고, 결국 매장
 * 사진 4장이 `/`·`/about`·`/system`·`/brands` 네 곳에, 곱창 팬이 세 곳에
 * 똑같이 나왔다. 사용자가 화면을 보고 지적해서야 발견했다 — lint·typecheck·
 * build·기존 테스트 어느 것도 "같은 사진을 여러 페이지에 썼다"를 모른다.
 *
 * 규칙과 자산별 자리는 DESIGN.md "자산은 한 자리에서만 쓴다"에 있다.
 * 사진을 새로 배치할 때 이 테스트가 먼저 실패하면, 우회하지 말고 그 표를
 * 먼저 고친다.
 */
const PAGES = [
  "/",
  "/about",
  "/brands",
  "/system",
  "/partnership",
  "/contact",
] as const;

/**
 * 예외 1 — 배경 텍스처. `alt=""`인 장식이라 "또 그 사진"으로 읽히지 않고,
 * `StatBand`라는 한 컴포넌트가 여러 페이지에 재사용되는 것뿐이다.
 * 파일명으로 예외를 두는 이유: 배경 텍스처는 자리가 아니라 자산의 성격이다.
 */
const DECORATIVE_TEXTURES = ["charcoal-embers"];

/**
 * 예외 2 — 지도 마커 팝오버. 208px 썸네일이고 `WorldMap` 한 컴포넌트의
 * 부속이라 사진 자리를 두 번 쓴 것과는 다르다.
 *
 * 파일명이 아니라 **자리**로 예외를 준다(`data-map-photo`). 파일명으로 빼면
 * 그 사진을 다른 섹션에 크게 써도 검사를 빠져나간다.
 */
const MAP_PHOTO_SELECTOR = "[data-map-photo] img";

/** `/_next/image?url=%2Fphotos%2Fx.jpg&…` 에서 원본 경로만 뽑는다. */
const masterPath = (src: string) => {
  const match = /[?&]url=([^&]+)/.exec(src);
  return decodeURIComponent(match ? match[1] : src);
};

test("같은 사진이 두 페이지에 나오지 않는다", async ({ page }) => {
  /** 원본 경로 → 그 사진이 나온 페이지 목록 */
  const seen = new Map<string, string[]>();

  for (const path of PAGES) {
    await page.goto(path);
    // lazy 이미지까지 실제로 붙이려면 끝까지 스크롤해야 한다
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    });

    const sources = await page
      .locator("img")
      .evaluateAll(
        (nodes, mapSelector) =>
          nodes
            .filter((node) => !node.closest(mapSelector.replace(" img", "")))
            .map(
              (node) => (node as HTMLImageElement).getAttribute("src") ?? "",
            ),
        MAP_PHOTO_SELECTOR,
      );

    const onThisPage = new Set(
      sources
        .map(masterPath)
        .filter((file) => file.startsWith("/"))
        .filter(
          (file) => !DECORATIVE_TEXTURES.some((key) => file.includes(key)),
        ),
    );

    for (const file of onThisPage) {
      seen.set(file, [...(seen.get(file) ?? []), path]);
    }
  }

  const reused = [...seen.entries()].filter(([, pages]) => pages.length > 1);
  expect(
    reused.map(([file, pages]) => `${file} → ${pages.join(", ")}`),
    "DESIGN.md '자산은 한 자리에서만 쓴다' 위반",
  ).toEqual([]);
});
