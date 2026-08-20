/** Tailwind 조건부 클래스 조합용 최소 유틸. */
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");
