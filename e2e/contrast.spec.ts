import { expect, test } from "./fixtures/dismiss-popup";
import {
  ADMIN_CONTENT_PAGES,
  STATIC_MARKETING_PAGES,
} from "./fixtures/page-lists";

/**
 * **실제로 겪은 실패에서 나온 센서다.**
 *
 * 섹션 상단 eyebrow 라벨이 전부 `text-muted-foreground`(#afafaf)였는데 흰
 * 배경에서 **2.19:1** — WCAG AA 본문 기준(4.5:1)의 절반이다. 두 세션 동안
 * "알려진 공백"에만 적혀 있었고, 그동안 lint·typecheck·build·E2E가 전부
 * 초록불이었다. 대비는 어떤 도구도 보지 않는 값이다.
 *
 * `src/app/contrast.test.ts`가 **토큰 값**을 검사하고, 이 파일이 **렌더된
 * 결과**를 검사한다. 둘 다 필요하다 — 토큰이 옳아도 밝은 배경에 어두운
 * 표면용 토큰을 쓰면 화면에서는 깨지고, 반대로 새 색을 인라인으로 박으면
 * 토큰 검사를 통째로 빠져나간다.
 *
 * **판정하지 않는 것**: 배경에 이미지·그라디언트가 있는 텍스트. 픽셀마다
 * 대비가 달라 단일 비율이 의미 없다. 그 경우의 규칙은 DESIGN.md
 * "사진 위 텍스트" 오버레이 표가 따로 정의하고, `stock-imagery.spec.ts`가
 * 강제한다.
 *
 * 대비는 콘텐츠가 정적 마케팅 카피든 관리자가 발행한 것이든 무관하게
 * 항상 지켜야 하므로, `copy-voice`와 달리 두 목록을 **모두** 검사한다
 * (목록의 단일 소스는 `fixtures/page-lists.ts`, plan.md A-11).
 */
const PAGES = [...STATIC_MARKETING_PAGES, ...ADMIN_CONTENT_PAGES] as const;

type Offender = {
  text: string;
  ratio: number;
  min: number;
  size: number;
  weight: number;
  fg: string;
  bg: string;
};

/**
 * 페이지 안에서 실행된다. `getComputedStyle`이 돌려주는 색은 Tailwind v4의
 * 불투명도 수식(`color-mix(in oklab, …)`) 때문에 `oklab(…)` 문자열일 수
 * 있어서, 정규식으로 숫자를 뽑으면 엉뚱한 값이 나온다(처음 이렇게 재서 전
 * 페이지가 오탐으로 걸렸다). 캔버스에 한 픽셀을 칠해 sRGB로 되읽는다.
 */
const auditPage = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const cx = canvas.getContext("2d", { willReadFrequently: true })!;

  const toRGBA = (css: string): [number, number, number, number] => {
    cx.fillStyle = "#000";
    cx.fillStyle = css;
    cx.clearRect(0, 0, 1, 1);
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };

  /** 전경을 배경 위에 알파 합성한다. */
  const over = (fg: [number, number, number, number], bg: number[]) =>
    [0, 1, 2].map((i) => Math.round(fg[i] * fg[3] + bg[i] * (1 - fg[3])));

  const luminance = ([r, g, b]: number[]) => {
    const f = (c: number) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };

  const ratio = (a: number[], b: number[]) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };

  /** 조상을 올라가며 불투명해질 때까지 배경을 합성한다. */
  const backgroundOf = (el: Element) => {
    let node: Element | null = el;
    let acc: [number, number, number, number] | null = null;

    while (node && node !== document.documentElement) {
      const cs = getComputedStyle(node);
      // 사진·텍스처·그라디언트 위에서는 단일 비율이 의미 없다.
      if (cs.backgroundImage !== "none") return { skip: true as const };

      const layer = toRGBA(cs.backgroundColor);
      if (layer[3] > 0) {
        acc = acc
          ? ([
              ...over(acc, layer),
              Math.min(1, acc[3] + layer[3] * (1 - acc[3])),
            ] as [number, number, number, number])
          : layer;
        if (acc[3] >= 0.999)
          return { skip: false as const, rgb: acc.slice(0, 3) };
      }
      node = node.parentElement;
    }

    const base = toRGBA(getComputedStyle(document.body).backgroundColor);
    return {
      skip: false as const,
      rgb: acc ? over(acc, base) : base.slice(0, 3),
    };
  };

  const offenders: Offender[] = [];

  for (const el of document.querySelectorAll("body *")) {
    // 자기 자신이 직접 가진 텍스트만 본다(조상이 자식 텍스트로 중복 계상되지 않게).
    const text = [...el.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent?.trim() ?? "")
      .join("");
    if (!text) continue;

    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    if (Number(cs.opacity) === 0) continue;
    if (!el.getClientRects().length) continue;

    const bg = backgroundOf(el);
    if (bg.skip) continue;

    const fg = over(toRGBA(cs.color), bg.rgb);
    const value = ratio(fg, bg.rgb);

    const size = Number.parseFloat(cs.fontSize);
    const weight = Number.parseInt(cs.fontWeight, 10) || 400;
    // WCAG 2.2 대형 텍스트 예외: 24px 이상, 또는 18.66px 이상이면서 bold.
    const min = size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;

    if (value < min) {
      offenders.push({
        text: text.slice(0, 40),
        ratio: Number(value.toFixed(2)),
        min,
        size,
        weight,
        fg: `rgb(${fg})`,
        bg: `rgb(${bg.rgb})`,
      });
    }
  }
  return offenders;
};

test.describe("렌더된 텍스트 대비 (WCAG 2.2 AA)", () => {
  for (const path of PAGES) {
    test(`${path} — AA 미달 텍스트가 없다`, async ({ page }) => {
      await page.goto(path);
      // 리빌은 `opacity: 0`으로 시작한다. 끝까지 스크롤해 전부 켠 뒤에 잰다
      // (playwright.config의 reducedMotion 설정과 짝을 이룬다).
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(300);

      const offenders = await page.evaluate(auditPage);
      expect(
        offenders,
        "대비 미달 — DESIGN.md의 색 역할을 먼저 고친다(값을 인라인으로 박지 않는다)",
      ).toEqual([]);
    });
  }

  test("감사가 실제로 텍스트를 검사하고 있다", async ({ page }) => {
    // 셀렉터나 배경 추적이 망가지면 위 검사가 전부 조용히 통과해버린다.
    await page.goto("/");
    const checked = await page.evaluate(() => {
      let n = 0;
      for (const el of document.querySelectorAll("body *")) {
        const own = [...el.childNodes].some(
          (node) =>
            node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
        );
        if (own && el.getClientRects().length) n += 1;
      }
      return n;
    });
    expect(checked).toBeGreaterThan(30);
  });
});
