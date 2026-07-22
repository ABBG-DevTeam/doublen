import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isNavItemActive, NAV_ITEMS, ROUTES, SITEMAP_ROUTES } from "./routes";

/**
 * 실제로 겪은 실패에서 나온 센서다 — `NAV_ITEMS`와 풋터가 `/news`, `/contact`를
 * 링크하는 동안 두 라우트에 `page.tsx`가 없어 모든 페이지에 404 링크가 노출됐다.
 * lint/typecheck/build 어느 것도 이걸 잡지 못한다(문자열 상수라 타입이 맞고,
 * 빌드도 통과한다). 그래서 "노출하는 링크에는 페이지가 있다"를 여기서 강제한다.
 */
const APP_DIR = path.join(process.cwd(), "src", "app");

const hasPage = (href: string) =>
  existsSync(path.join(APP_DIR, href === "/" ? "" : href, "page.tsx"));

describe("노출되는 링크는 실제 페이지를 가리킨다", () => {
  it.each(NAV_ITEMS.map((item) => [item.label, item.href]))(
    "네비게이션 %s (%s)",
    (_label, href) => {
      expect(hasPage(href)).toBe(true);
    },
  );

  it("헤더/풋터 CTA가 가리키는 contact 페이지가 존재한다", () => {
    expect(hasPage(ROUTES.contact)).toBe(true);
  });

  it.each(SITEMAP_ROUTES.map((route) => [route]))(
    "사이트맵 경로 %s",
    (route) => {
      // 없는 URL을 사이트맵에 올리면 검색 엔진에 404를 제출하는 셈이다.
      expect(hasPage(route)).toBe(true);
    },
  );

  it("news와 faq는 페이지가 있고 네비게이션에도 있다(A-3, A-4)", () => {
    expect(hasPage(ROUTES.news)).toBe(true);
    expect(hasPage(ROUTES.faq)).toBe(true);
    const navHrefs: readonly string[] = NAV_ITEMS.map((item) => item.href);
    expect(navHrefs).toContain(ROUTES.news);
    expect(navHrefs).toContain(ROUTES.faq);
  });
});

/**
 * 활성 표시는 틀려도 빌드·타입체크가 통과한다 — 화면을 봐야만 드러나는
 * 종류의 버그라 경계 조건을 기계로 고정한다.
 */
describe("isNavItemActive", () => {
  it("정확히 같은 경로면 활성이다", () => {
    for (const item of NAV_ITEMS) {
      expect(isNavItemActive(item.href, item.href), item.label).toBe(true);
    }
  });

  it("어느 페이지에서든 활성 항목은 최대 하나다", () => {
    // 두 개가 동시에 켜지면 "지금 어디인가"라는 정보 자체가 무의미해진다
    for (const item of NAV_ITEMS) {
      const active = NAV_ITEMS.filter((candidate) =>
        isNavItemActive(item.href, candidate.href),
      );
      expect(
        active.map((a) => a.href),
        item.href,
      ).toEqual([item.href]);
    }
  });

  it("하위 경로도 활성으로 본다", () => {
    expect(isNavItemActive("/brands/byeokdol-gopchang", ROUTES.brands)).toBe(
      true,
    );
  });

  it("접두사만 같은 다른 경로는 활성이 아니다", () => {
    // "/aboutus"가 "/about"으로 시작한다고 활성이 되면 안 된다
    expect(isNavItemActive("/aboutus", ROUTES.about)).toBe(false);
  });

  it("홈은 하위 경로 규칙을 적용하지 않는다", () => {
    // 적용하면 "/"가 모든 경로의 접두사라 전 페이지에서 홈이 활성이 된다
    expect(isNavItemActive(ROUTES.about, ROUTES.home)).toBe(false);
    expect(isNavItemActive(ROUTES.home, ROUTES.home)).toBe(true);
  });

  it("네비에 없는 페이지에서는 아무것도 활성이 아니다", () => {
    for (const path of [ROUTES.contact, ROUTES.privacy, ROUTES.home]) {
      expect(
        NAV_ITEMS.filter((item) => isNavItemActive(path, item.href)),
        path,
      ).toEqual([]);
    }
  });
});
