"use client";

import { useEffect, useRef, type RefObject } from "react";

/** 모달 안에서 포커스를 받을 수 있는 것들. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Options = {
  open: boolean;
  onClose: () => void;
};

/**
 * 스크림으로 뒤 콘텐츠를 덮는 모든 오버레이의 **공용 동작**이다
 * (`useNavDrawer`에서 추출 — DESIGN.md "덮는 UI" 5종 세트 중 데스크톱
 * 폭 자동 닫힘을 뺀 네 개, plan.md A-5). 하나라도 빠지면 마우스로는
 * 멀쩡한데 키보드·스크린리더에서 깨진다:
 *
 * 1. Esc로 닫힌다
 * 2. 열릴 때 포커스가 패널로 들어가고, 닫힐 때 원래 자리로 돌아간다
 * 3. Tab이 패널을 벗어나지 않는다
 * 4. 뒤 페이지가 스크롤되지 않는다
 *
 * 데스크톱 폭 전환 시 자동으로 닫는 동작(다섯 번째)은 모바일 전용 드로어의
 * 특수 규칙이라 여기 넣지 않았다 — `useNavDrawer`가 이 훅 위에 그 규칙만
 * 추가로 쌓는다.
 */
export const useModalBehavior = ({ open, onClose }: Options) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // 2) 포커스 이동과 복귀
  useEffect(() => {
    if (!open) return;

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // 패널 자체에 넣는다 — 첫 포커스 가능 항목에 바로 꽂으면 스크린리더가
    // "모달이 열렸다"는 사실을 건너뛰고 그 항목만 읽는다.
    panelRef.current?.focus();

    return () => {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [open]);

  // 1) Esc + 3) 포커스 가두기
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const items = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (!event.shiftKey && (active === last || active === panel)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // 4) 뒤 페이지 스크롤 잠금
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return { panelRef } as { panelRef: RefObject<HTMLDivElement | null> };
};
