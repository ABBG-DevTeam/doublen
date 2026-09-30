import { expect, test } from "./fixtures/dismiss-popup";
import { STATIC_MARKETING_PAGES } from "./fixtures/page-lists";
import { TARGET_REGIONS } from "../src/shared/constants/company";

/**
 * **실제로 겪은 실패에서 나온 센서다.**
 *
 * 사용자가 "랜딩·About·Global Partnership 내용이 중복된다, 세계 지도 UI도
 * 여러 곳에 있다"고 지적했다. 세어 보니 문의 폼이 홈과 `/partnership`에
 * 문장 22개까지 똑같이, 지도와 범례가 7개, StatBand가 7개 겹쳐 있었다.
 * 페이지를 하나씩 만들다 보면 있는 컴포넌트를 재사용하는 것이 자연스러워서
 * 사람 눈으로는 잘 안 보인다 — 한 페이지씩 보면 다 멀쩡하기 때문이다.
 *
 * 소유 페이지 표와 예외의 근거는 DESIGN.md "주장은 한 페이지가 소유한다".
 *
 * 헤더·푸터는 전 페이지 공통이므로 검사에서 뺀다.
 */
const PAGES = STATIC_MARKETING_PAGES;

/**
 * 여러 페이지에 그대로 나와도 되는 문장.
 *
 * **핵심 주장과 CTA, 법인 정보뿐이다.** "27개점 / 폐업 0"은 이 사이트의 유일한
 * 설득 근거라 반복이 정상이고, CTA는 페이지마다 있어야 한다. 여기에 항목을
 * 추가할 때는 "왜 이 문장은 두 번 나와야 하는가"를 주석으로 남긴다 —
 * 근거 없이 늘어나면 이 센서는 곧 무의미해진다.
 */
const ALLOWED_REPEATS: readonly (string | RegExp)[] = [
  // 핵심 주장 — 6페이지 전부에 나오는 것이 의도다
  /^none has closed\.?$/i,
  /^twenty-seven stores( in korea)?\.?$/i,
  // CTA 라벨
  "Become a partner",
  "Global partnership",
  "See the numbers",
  "Our brands",
  // 폼 컨트롤의 라벨과 옵션 — 홈 축약 카드와 /partnership 전체 폼이 **같은
  // 선택지**를 제시해야 하므로 반복이 필연이다. 여기서 문구를 다르게 쓰면
  // 두 폼이 서로 다른 시장 목록을 가진 것처럼 보여 오히려 틀린다.
  "Target market",
  "Select a country or region",
  "Other (tell us in the message)",
  ...TARGET_REGIONS,
  // 개인정보처리방침 링크 — 개인정보를 입력받는 자리마다 있어야 한다
  "How we handle your data",
  // 시장 카드의 상태 배지. 값이 두 개뿐인 열거형 라벨이라 페이지마다 다르게
  // 쓰면 같은 상태가 다른 상태로 읽힌다.
  "Seeking master partner",
  "Now expanding",
  // 브랜드명
  "BYEOKDOL GOPCHANG",
  // 법인 정보 — /about 회사 밴드와 /contact 양쪽에서 정보로 쓰인다
  /^Double N Corporation Co\., Ltd\.$/,
  /Beopwon-ro, Songpa-gu, Seoul/,
  /^110-88-02297$/,
  /^double-n@double-n\.co\.kr$/,
  /^1551-5035$/,
  /^Kwanwoo Kim$/,
];

const isAllowed = (sentence: string) =>
  ALLOWED_REPEATS.some((rule) =>
    typeof rule === "string" ? rule === sentence : rule.test(sentence),
  );

test("같은 문장이 두 페이지에 반복되지 않는다", async ({ page }) => {
  /** 문장 → 그 문장이 나온 페이지 목록 */
  const seen = new Map<string, string[]>();

  for (const path of PAGES) {
    await page.goto(path);
    const text = await page.evaluate(() => {
      // 헤더·푸터는 전 페이지 공통이라 검사 대상이 아니다
      document.querySelectorAll("header, footer").forEach((n) => n.remove());
      return document.body.innerText;
    });

    const sentences = new Set(
      text
        .split(/\n+|(?<=[.!?])\s+/)
        .map((s) => s.trim().replace(/\s+/g, " "))
        // 너무 짧은 조각(라벨·숫자)은 우연히 겹치므로 문장 길이만 본다
        .filter((s) => s.length > 12)
        .filter((s) => !isAllowed(s)),
    );

    for (const sentence of sentences) {
      seen.set(sentence, [...(seen.get(sentence) ?? []), path]);
    }
  }

  const repeated = [...seen.entries()]
    .filter(([, pages]) => pages.length > 1)
    .map(([sentence, pages]) => `[${pages.join(" ")}] ${sentence}`);

  expect(
    repeated,
    "DESIGN.md '주장은 한 페이지가 소유한다' 위반 — 문장을 그 페이지 독자에게 맞게 다시 쓰거나, 반복이 맞다면 ALLOWED_REPEATS에 근거와 함께 추가한다",
  ).toEqual([]);
});
