/**
 * `next/og`(satori) 전용 색상 값.
 *
 * OG 이미지와 파비콘은 브라우저 CSS 파이프라인 밖에서 렌더된다 — satori는
 * `globals.css`의 `@theme` CSS 변수를 읽지 못하므로 리터럴 값이 필요하다.
 * DESIGN.md "토큰 규칙 센서"의 hex 금지 규칙에 대한 **유일한 예외**이고,
 * 흩어지지 않게 이 파일 한 곳에만 둔다.
 *
 * 값의 출처는 `src/app/globals.css`의 `:root`다. 거기서 바꾸면 여기도 바꾼다.
 */
export const OG_COLORS = {
  /** --primary */
  black: "#000000",
  /** --primary-foreground */
  onBlack: "#ffffff",
  /** --ember — 강조 수치 전용 (CTA에는 쓰지 않는다) */
  ember: "#d6431b",
  /** 검정 밴드 위 보조 텍스트 (흰색 70%를 불투명 값으로 환산) */
  onBlackMuted: "#b3b3b3",
} as const;
