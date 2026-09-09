"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  /** 스태거용 지연. 같은 섹션의 그리드 아이템에 index * 80ms 정도로 준다. */
  delayMs?: number;
  /** 히어로처럼 첫 화면에 있는 블록 — 스크롤을 기다리지 않고 마운트 직후 재생. */
  immediate?: boolean;
  /** 그리드/리스트 안에서 래퍼가 유효한 자식이 되도록 태그를 고른다. */
  as?: "div" | "li";
  className?: string;
  variant?: "rise" | "fade" | "left" | "right" | "shutter";
};

/**
 * 스크롤 진입 리빌. `CountUp`과 같은 규율을 따른다 — IntersectionObserver로
 * **한 번만** 재생하고(되감지 않는다), `prefers-reduced-motion: reduce`면
 * CSS 쪽에서 통째로 꺼진다(globals.css).
 *
 * 페이지별 방향·사진 마스크는 CSS 변형으로 선택한다.
 *
 * 주의: 초기 상태가 `opacity: 0`이라 JS가 없으면 콘텐츠가 보이지 않는다.
 * `layout.tsx`의 noscript 오버라이드와 짝으로만 쓴다.
 */
export function Reveal({
  children,
  delayMs = 0,
  immediate = false,
  as: Tag = "div",
  className,
  variant = "fade",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (immediate) {
      // 커밋 직후 동기적으로 켜면 브라우저가 opacity:0 상태를 한 번도
      // 그리지 않아 transition이 생략된다(그리고 lint의
      // react-hooks/set-state-in-effect에도 걸린다). 한 프레임 그린 뒤 켠다.
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setRevealed(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }

    const el = ref.current;
    if (!el) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setRevealed(true);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // 교차했거나, 이미 지나쳐 위로 올라간 경우 모두 노출한다.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal();
      },
      // 요소가 조금 들어왔을 때 시작한다. 완전히 보인 뒤 재생하면 이미 읽고
      // 있는 문단이 뒤늦게 움직여 오히려 산만하다.
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    /*
     * IntersectionObserver만으로는 부족하다. 교차 비율이 0에서 0으로 유지되면
     * 콜백이 오지 않는데, **뷰포트 아래에 있던 요소를 한 프레임에 지나쳐 위로
     * 보내면** 정확히 그 상태가 된다(앵커 진입, 스크롤 위치 복원, 빠른 플릭).
     * 그러면 그 블록은 opacity:0으로 영영 남는다 — E2E가 실제로 잡아낸 경로다.
     * 스크롤 중 위치만 확인하는 가벼운 폴백을 붙인다.
     */
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) reveal();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // clip-path가 교차 영역을 0으로 만들 수 있으므로 첫 화면은 박스로 판별한다.
    const initialFrame = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(initialFrame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [immediate]);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      className={cn("reveal", className)}
      data-motion={variant}
      onFocusCapture={() => setRevealed(true)}
      data-revealed={revealed ? "true" : "false"}
      style={
        delayMs
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
