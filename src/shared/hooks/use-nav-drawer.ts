"use client";

import { useEffect } from "react";
import { useModalBehavior } from "./use-modal-behavior";

/** 인라인 네비로 돌아가는 폭. `lg:hidden`과 반드시 같은 값이어야 한다. */
const DESKTOP_QUERY = "(min-width: 1024px)";

type Options = {
  open: boolean;
  onClose: () => void;
};

/**
 * 모바일 네비 드로어의 **동작**만 담당한다(DESIGN.md `nav-drawer`).
 * 그리기는 `MobileNavDrawer`가, 열림 상태는 `SiteHeader`가 소유한다 —
 * CLAUDE.md §15의 "렌더 전용 컴포넌트 + 오케스트레이션 훅" 구분이다.
 *
 * Esc·포커스 진입/복귀·Tab 가두기·스크롤 잠금 네 개는 스크림을 까는 모든
 * 오버레이의 공용 동작이라 `useModalBehavior`로 옮겼다(plan.md A-5, 팝업
 * 모달과 공유). 이 훅은 **드로어에만 있는 다섯 번째 규칙**만 더한다:
 *
 * 5. 데스크톱 폭으로 넘어가면 닫힌다 — 드로어가 `lg:hidden`이라 사라지는데
 *    스크롤 잠금과 포커스 함정만 남으면 페이지가 먹통이 된다
 *
 * **포커스 진입이 `globals.css`의 `.nav-drawer`에 의존하는 것도 그대로다.**
 * 거기서 `visibility`를 지속시간이 아니라 **지연**으로 다루기 때문에 열리는
 * 즉시 `visible`이 된다. duration을 주면 첫 순간에 아직 `hidden`이고,
 * `visibility: hidden` 요소에 대한 `.focus()`는 **에러 없이 무시된다** —
 * 마우스로는 멀쩡하고 Tab 가두기도 동작해서, 키보드로 열었을 때 포커스가
 * 햄버거에 남는다는 것만 조용히 틀린다. `e2e/nav-drawer.spec.ts`가 잡는다.
 */
export const useNavDrawer = ({ open, onClose }: Options) => {
  const { panelRef } = useModalBehavior({ open, onClose });

  // 5) 데스크톱 폭으로 넘어가면 닫는다
  useEffect(() => {
    if (!open) return;

    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) onClose();
    };
    onChange();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  return { panelRef };
};
