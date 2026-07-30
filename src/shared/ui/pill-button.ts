import { cn } from "@/shared/lib/utils";

/**
 * DESIGN.md `components.button-primary` / `button-secondary`의 단일 구현체.
 *
 * 컴포넌트가 아니라 **클래스 문자열을 만드는 함수**다. 이 사이트의 CTA는
 * 대부분 `next/link`이고 일부는 `<button>`(폼 제출, error.tsx의 reset)이라,
 * 감싸는 컴포넌트를 만들면 두 태그를 위한 분기가 생긴다. 클래스만 주면
 * 호출부가 알맞은 태그를 그대로 쓴다.
 *
 * **왜 추출했는가**: 같은 클래스 문자열이 10곳에 복사돼 있었고, 그 사이에서
 * 세로 패딩이 12px(헤더)과 14px(나머지)로 갈렸다. 복사본이 여럿이면 규칙이
 * 아니라 취향이 된다.
 *
 * **세로 패딩은 `py-3`(12px = `{spacing.md}`)이다.** 이전에 쓰던 14px는
 * DESIGN.md `spacing` 스케일(4/6/8/12/16/20/24/32)에 아예 없는 값이었다.
 * 12 + 20(body-md-strong 행간) + 12 = 44px 콘텐츠 박스이고, 여기에 hairline
 * 두 줄이 더해져 렌더 높이는 **46px**다 — WCAG 2.2 터치 타깃(44×44)을 넘긴다.
 * `e2e/pill-button.spec.ts`가 실측한다.
 *
 * **네 변형 모두 1px 테두리를 갖는다.** 2차 CTA에만 테두리를 두면 그것만
 * 2px 높아진다(처음 만들었을 때 44 vs 46으로 갈렸다). 테두리 색을 각 변형이
 * 직접 지정하는 이유는 순서 의존을 피하기 위해서다 — BASE에
 * `border-transparent`를 두고 변형이 덮어쓰면, 같은 유틸리티 계열이라
 * 어느 쪽이 이기는지가 클래스 순서가 아니라 Tailwind의 CSS 생성 순서에
 * 달리게 된다.
 *
 * **가로 패딩은 BASE가 아니라 변형이 갖는다.** 아이콘 토글만 24px이 아니라
 * 16px인데, BASE에 `px-6`을 두고 거기에 `px-4`를 얹으면 위와 같은 순서
 * 의존이 생긴다. 높이를 정하는 세로 값만 BASE에 둔다 — 드리프트가 났던
 * 축이 그쪽이다.
 */
const BASE =
  "motion-button text-body-md-strong rounded-pill inline-block border py-3 text-center";

const VARIANTS = {
  /** 검정 pill — 밝은 표면의 1차 CTA. 이 시스템의 전환 앵커다. */
  primary:
    "bg-primary border-primary text-primary-foreground px-6 transition-opacity hover:opacity-85",
  /** 테두리만 있는 흰 pill — 밝은 표면에서 검정 pill과 짝을 이루는 2차 CTA. */
  secondary: "border-border bg-white px-6 transition-colors hover:bg-muted",
  /** 흰 pill — 검정 밴드 위에서는 흰색이 1차 CTA가 된다(흑백 위계가 뒤집힌다). */
  onDark:
    "bg-white border-white text-primary px-6 transition-opacity hover:opacity-85",
  /**
   * 글자 대신 아이콘 하나를 담는 토글(모바일 햄버거). **세로는 CTA와 같게**
   * 둔다 — 헤더에서 CTA 옆에 나란히 서는 자리라 높이가 다르면 그것만 눈에
   * 띈다. 가로는 `{spacing.md}`로 좁혀 20px 아이콘과 합쳐 **46×46 정원**이
   * 된다. 접근 가능한 이름은 호출부가 `aria-label`로 준다.
   *
   * 내용물은 20×20 `block` SVG여야 한다. 텍스트 글리프(☰)를 쓰면 폰트마다
   * 크기가 달라지고, 실제로 원 안에서 아이콘만 작아 보였다.
   */
  iconToggle: "border-border bg-white px-3 transition-colors hover:bg-muted",
} as const;

export type PillButtonVariant = keyof typeof VARIANTS;

export const pillButton = (
  variant: PillButtonVariant,
  className?: string,
): string => cn(BASE, VARIANTS[variant], className);
