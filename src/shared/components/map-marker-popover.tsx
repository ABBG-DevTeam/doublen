"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib/utils";
import { blurProps } from "@/shared/lib/image-blur";

type MapMarkerPopoverProps = {
  label: string;
  /** 지도 뷰박스 좌표를 퍼센트로 환산한 값. `WorldMap`이 계산해 넘긴다. */
  left: string;
  top: string;
  /** 라벨과 팝오버가 마커의 어느 쪽으로 뻗을지. 지도 가장자리로 넘치지 않게 고른다. */
  align: "right" | "left";
  /** 강조 마커(운영 중이 아닌 확장 시장)는 ember로 쓴다. */
  tone: "on-dark" | "ember";
  photo: { src: string; alt: string; caption: string };
};

/**
 * 지도 마커의 라벨 겸 사진 팝오버.
 *
 * **호버 전용으로 만들지 않았다.** 호버는 키보드에도 터치에도 없다 —
 * 그래서 라벨을 `<button aria-expanded>`로 만들어 클릭/엔터로도 열리게 하고,
 * 포커스가 들어오면 함께 열리며, Esc로 닫힌다(WCAG 2.2 §1.4.13 dismissible).
 * 팝오버 자체도 호버 영역 안에 있어 마우스를 사진 위로 옮겨도 닫히지 않는다.
 *
 * **클릭은 열기만 한다(토글이 아니다).** 토글로 두면 마우스 사용자가 라벨을
 * 누르는 순간 호버로 이미 열려 있던 팝오버가 닫혀 "눌렀더니 사라지는" 동작이
 * 된다(E2E가 실제로 이 충돌을 잡아냈다). 닫는 경로는 마우스 이탈 / 포커스
 * 이탈 / Esc / 바깥 클릭 네 가지이고, 마지막 것이 호버가 없는 터치를 받는다.
 *
 * 사진과 캡션은 항상 같이 뜬다. 베트남 사진은 스톡이라 캡션이 "아직 매장이
 * 없다"고 말해 주지 않으면 진출 실적으로 읽힌다 (DESIGN.md "스톡 사진 사용 규칙").
 */
export function MapMarkerPopover({
  label,
  left,
  top,
  align,
  tone,
  photo,
}: MapMarkerPopoverProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      // 닫은 뒤 포커스가 허공에 남지 않도록 트리거로 되돌린다
      wrapperRef.current?.querySelector("button")?.focus();
    };
    // 터치에는 마우스 이탈이 없다 — 바깥을 눌러 닫는 경로가 유일하다
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="absolute hidden -translate-y-1/2 sm:block"
      style={{ left, top }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
        className={cn(
          "text-caption tracking-eyebrow rounded-pill block px-3 py-1 font-medium uppercase",
          align === "left" && "-translate-x-full",
          tone === "ember" ? "text-ember" : "text-white",
        )}
      >
        {label}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "rounded-lg bg-black-elevated absolute top-6 w-52 border border-white/15 p-2",
          align === "left" ? "right-0 -translate-x-3" : "left-0 translate-x-3",
        )}
      >
        {/* `data-map-photo`는 `e2e/asset-reuse.spec.ts`가 읽는 표식이다.
            지도 팝오버 사진은 "자산은 한 자리에서만 쓴다"의 명시적 예외라
            (208px 썸네일이고 지도라는 한 컴포넌트의 부속이다) 중복 검사에서
            빼야 하는데, 파일명으로 예외를 두면 그 사진을 다른 곳에 써도
            검사를 빠져나간다. 자리로 예외를 준다. */}
        <div
          data-map-photo
          className="rounded-md relative aspect-video w-full overflow-hidden"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="208px"
            quality={82}
            {...blurProps(photo.src)}
          />
        </div>
        <p className="text-caption mt-2 text-white/70">{photo.caption}</p>
      </div>
    </div>
  );
}
