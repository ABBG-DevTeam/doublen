import { expect, test } from "./fixtures/dismiss-popup";
import type { Page } from "@playwright/test";

/**
 * **실제로 겪은 실패에서 나온 센서다.**
 *
 * CTA pill의 클래스 문자열이 10곳에 복사돼 있었고, 그 사이에서 세로 패딩이
 * 헤더 12px / 나머지 14px로 갈렸다. 14px는 DESIGN.md `spacing` 스케일
 * (4/6/8/12/16/20/24/32)에 아예 없는 값이었는데도 lint·typecheck·build·
 * 기존 테스트가 전부 통과했다 — 어떤 도구도 "버튼 높이가 서로 다르다"를
 * 보지 않는다. 두 세션에 걸쳐 "알려진 공백"에만 적혀 있다가 고쳐졌다.
 *
 * 구현은 `src/shared/ui/pill-button.ts` 하나이고, 이 테스트는 **렌더된
 * 결과**를 잰다. 소스를 검사하면 클래스가 실제로 적용됐는지는 모른다
 * (존재하지 않는 Tailwind 클래스는 조용히 무시된다 — `globals.test.ts`
 * 주석 참고).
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
 * DESIGN.md `button-primary`: {spacing.md} 12 + body-md-strong 행간 20 + 12
 * = 44px 콘텐츠 박스, + hairline 1px × 2 = 46px 렌더 높이.
 * WCAG 2.2 터치 타깃(44×44)을 넘긴다.
 */
const PILL_HEIGHT = 46;

/**
 * 브라우저마다 서브픽셀 반올림이 다르므로 1px을 허용한다. 12px vs 14px
 * 패딩 차이는 4px라 이 허용치로도 확실히 갈린다.
 */
const TOLERANCE = 1;

/**
 * pill CTA만 고른다. 두 조건을 **함께** 만족해야 한다:
 * `rounded-pill`(햄버거·지도 마커 라벨·"Now expanding" 배지를 뺀 나머지 중)
 * 이면서 `text-body-md-strong` 라벨(16px/500)을 가진 것.
 *
 * 한쪽만 보면 안 된다 — `text-body-md-strong`만 보면 네비 링크와 푸터
 * 이메일까지 잡히고(높이 20px), `rounded-pill`만 보면 12px 배지가 잡힌다.
 * 처음 쓸 때 전자로 만들어 5개 페이지가 오탐으로 실패했다.
 */
const CTA_SELECTOR =
  "a.rounded-pill.text-body-md-strong, button.rounded-pill.text-body-md-strong";

const ctaBoxes = async (page: Page) => {
  const nodes = page.locator(CTA_SELECTOR);
  const count = await nodes.count();
  const found: { label: string; height: number; paddingY: string }[] = [];

  for (let i = 0; i < count; i += 1) {
    const node = nodes.nth(i);
    if (!(await node.isVisible())) continue;

    const box = await node.boundingBox();
    if (!box) continue;

    found.push({
      label: ((await node.textContent()) ?? "").trim(),
      height: box.height,
      paddingY: await node.evaluate((el) => {
        const style = getComputedStyle(el);
        return `${style.paddingTop}/${style.paddingBottom}`;
      }),
    });
  }
  return found;
};

test.describe("pill CTA 치수", () => {
  for (const path of PAGES) {
    test(`${path} — 모든 CTA가 ${PILL_HEIGHT}px이다`, async ({ page }) => {
      await page.goto(path);
      const boxes = await ctaBoxes(page);

      // 셀렉터가 아무것도 못 잡으면 아래 검사가 조용히 통과해버린다.
      expect(boxes.length, `${path}에서 CTA를 찾지 못했다`).toBeGreaterThan(0);

      const wrong = boxes.filter(
        (box) => Math.abs(box.height - PILL_HEIGHT) > TOLERANCE,
      );
      expect(
        wrong,
        "높이가 다른 CTA — pillButton()을 쓰지 않고 클래스를 복사했을 것이다",
      ).toEqual([]);
    });
  }

  test("헤더 CTA와 히어로 CTA가 같은 높이다", async ({ page }) => {
    // 원래 어긋난 지점이 정확히 이 둘이었다(헤더 44px / 히어로 48px).
    await page.goto("/");
    const header = page
      .getByRole("banner")
      .getByRole("link", { name: "Contact us" });
    const hero = page
      .getByRole("main")
      .getByRole("link", { name: "Global partnership" })
      .first();

    const [headerBox, heroBox] = await Promise.all([
      header.boundingBox(),
      hero.boundingBox(),
    ]);

    expect(headerBox?.height).toBeCloseTo(heroBox?.height ?? -1, 0);
  });

  test("CTA가 WCAG 2.2 터치 타깃(44×44)을 만족한다", async ({ page }) => {
    await page.goto("/");
    const boxes = await ctaBoxes(page);

    const tooSmall = boxes.filter((box) => box.height < 44 - TOLERANCE);
    expect(tooSmall, "44px 미만 CTA").toEqual([]);
  });
});

/**
 * 헤더 햄버거는 `lg:hidden`이라 데스크톱 뷰포트에서는 위 검사에 아예 잡히지
 * 않는다. 실제로 그 때문에 42px인 채로 남아 있었다 — 데스크톱만 재면 모바일
 * 전용 요소는 영원히 검사 밖이다.
 */
test.describe("모바일 헤더", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("햄버거 토글이 CTA와 같은 높이다", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    const box = await toggle.boundingBox();

    expect(box?.height).toBeCloseTo(PILL_HEIGHT, 0);
    // 터치 타깃은 세로만이 아니라 가로도 44px 이상이어야 한다.
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  });

  test("토글 아이콘이 원 안에서 충분히 크다", async ({ page }) => {
    // 처음엔 텍스트 글리프(☰)를 썼는데, 폰트가 그리는 크기가 작아 46px 원
    // 안에서 아이콘만 쪼그라들어 보였다 — 높이는 맞는데 보기 싫은 상태라
    // 치수 검사만으로는 안 잡혔다. 아이콘이 버튼의 몇 %인지를 직접 잰다.
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    const icon = toggle.locator("svg");

    await expect(icon, "글리프가 아니라 SVG여야 한다").toBeVisible();

    const [buttonBox, iconBox] = await Promise.all([
      toggle.boundingBox(),
      icon.boundingBox(),
    ]);
    const fill = (iconBox?.width ?? 0) / (buttonBox?.width ?? 1);
    expect(Number(fill.toFixed(2))).toBeGreaterThanOrEqual(0.4);
  });

  test("메뉴를 열어도 모든 pill이 같은 높이다", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(
      page.getByRole("button", { name: "Close menu" }),
    ).toBeVisible();

    const boxes = await ctaBoxes(page);
    expect(boxes.length, "메뉴 안에서 CTA를 찾지 못했다").toBeGreaterThan(1);

    const wrong = boxes.filter(
      (box) => Math.abs(box.height - PILL_HEIGHT) > TOLERANCE,
    );
    expect(wrong).toEqual([]);
  });
});
