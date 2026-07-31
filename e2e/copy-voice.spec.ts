import { expect, test } from "./fixtures/dismiss-popup";
import { STATIC_MARKETING_PAGES } from "./fixtures/page-lists";

/**
 * **실제로 겪은 실패에서 나온 센서다.**
 *
 * 사용자가 사이트 전체를 읽고 "AI 말투 냄새가 난다"고 지적했다. 세어 보니
 * 특정 수사 장치가 페이지마다 기계적으로 반복되고 있었다 — em dash 삽입구가
 * 20군데, `X, not Y` 부정-정정 구문이 `/system` 한 페이지에만 6개였다.
 * 장치 하나가 문제가 아니라 **밀도**가 문제이므로 금지가 아니라 상한으로 막는다.
 *
 * 상한과 고친 사례는 DESIGN.md "카피 톤 규칙 (AI 말투 금지)"에 있다. 상한을
 * 넘겨야 할 문장이 생기면 우회하지 말고 그 표를 먼저 고친다 (CLAUDE.md §0).
 *
 * 소스 파일이 아니라 **렌더된 본문**을 본다. 카피가 JSX·상수·컴포넌트에 흩어져
 * 있어서 소스를 훑으면 한국어 주석까지 걸리고, 무엇보다 사용자가 읽는 것은
 * 렌더 결과다. `<title>`·OG `alt` 같은 메타데이터 구분자는 본문이 아니므로
 * 여기 걸리지 않는다.
 *
 * **관리자(double-n-admin) 콘텐츠 페이지(`/news`·`/faq`·`/privacy`)는
 * 대상이 아니다.** 이 규칙은 "정적 마케팅 카피"의 AI 말투를 잡기 위한
 * 것인데, 그 세 페이지는 관리자가 자유롭게 쓴 콘텐츠를 그대로 렌더한다 —
 * 관리자가 em dash 하나를 썼다고 이 사이트 코드에 문제가 있는 게 아니다.
 * 목록의 단일 소스는 `fixtures/page-lists.ts`(plan.md A-11).
 */
const PAGES = STATIC_MARKETING_PAGES;

const bodyText = async (
  page: import("@playwright/test").Page,
  path: string,
) => {
  await page.goto(path);
  // 리빌이 opacity:0으로 시작해도 innerText는 읽힌다(레이아웃에는 있다)
  return (await page.locator("body").innerText()).replace(/\s+/g, " ");
};

test.describe("카피 톤", () => {
  for (const path of PAGES) {
    test(`${path} — em dash를 본문에 쓰지 않는다`, async ({ page }) => {
      const text = await bodyText(page, path);
      const hits = text.match(/[^.!?]{0,60}—[^.!?]{0,60}/g) ?? [];
      expect(hits, "마침표·쉼표·콜론·괄호로 바꾸거나 문장을 나눈다").toEqual(
        [],
      );
    });

    test(`${path} — 부정 후 정정 구문은 1개까지`, async ({ page }) => {
      const text = await bodyText(page, path);
      const hits =
        text.match(
          /(?:\bis(?:n't| not)\b[^.!?]{0,80}?\bit'?s\b|,\s*not\b|\.\s*Not\b)/gi,
        ) ?? [];
      expect(
        hits.length,
        `발견: ${hits.join(" / ")} — 페이지마다 정보량이 가장 큰 하나만 남긴다 (DESIGN.md 카피 톤 규칙)`,
      ).toBeLessThanOrEqual(1);
    });

    test(`${path} — 한 문장에서 "the same"을 3번 이상 반복하지 않는다`, async ({
      page,
    }) => {
      const text = await bodyText(page, path);
      const offenders = text
        .split(/(?<=[.!?])\s+/)
        .filter(
          (sentence) => (sentence.match(/\bthe same\b/gi) ?? []).length >= 3,
        );
      expect(offenders, "운율용 반복은 뺀다").toEqual([]);
    });
  }
});
