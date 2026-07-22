import { cn } from "@/shared/lib/utils";

type LogoMarkProps = {
  /** 정사각형 한 변 길이(px). 옆에 놓이는 텍스트의 행간에 맞춘다. */
  size?: number;
  /** `onDark`는 검정 배경(footer) 위에 놓일 때 반전해서 그린다. */
  variant?: "onLight" | "onDark";
  className?: string;
};

/**
 * 로고 벡터 원본이 없어(DESIGN.md "알려진 공백") 파비콘(`app/icon.tsx`)과
 * 같은 타입 기반 마크를 인라인 UI에도 재사용한다 — 검정 바탕에 흰 "NN".
 * 에셋을 받으면 이 컴포넌트만 이미지로 바꾸면 호출부는 그대로 둘 수 있다.
 *
 * `bg-primary`/`text-primary-foreground` 토큰을 그대로 쓰므로 `--primary`가
 * 바뀌면 마크도 같이 바뀐다 — hex를 직접 박지 않는다.
 */
export const LogoMark = ({
  size = 20,
  variant = "onLight",
  className,
}: LogoMarkProps) => (
  <span
    aria-hidden="true"
    className={cn(
      "rounded-xs inline-flex shrink-0 items-center justify-center font-bold",
      variant === "onDark"
        ? "bg-primary-foreground text-primary"
        : "bg-primary text-primary-foreground",
      className,
    )}
    style={{
      width: size,
      height: size,
      fontSize: size * 0.5,
      letterSpacing: "-0.05em",
    }}
  >
    NN
  </span>
);
