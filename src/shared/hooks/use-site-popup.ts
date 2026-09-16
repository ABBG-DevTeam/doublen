"use client";

import {
  useCallback,
  useMemo,
  useReducer,
  useState,
  useSyncExternalStore,
} from "react";
import type { SitePopup } from "@/features/site-popup/types";
import { useModalBehavior } from "./use-modal-behavior";

const seenKey = (id: string) => `dn-popup-seen:${id}`;
const hiddenUntilKey = (id: string) => `dn-popup-hidden-until:${id}`;

/** `sessionStorage`/`localStorage`는 이 탭 안에서 다른 곳이 바꿀 일이 없다 — 구독할 이벤트가 없다. */
const noopSubscribe = () => () => {};

/**
 * "오늘 하루 보지 않기" 체크. `sessionStorage`(탭 세션 한정)와 별개로
 * `localStorage`에 자정까지의 타임스탬프를 적어둔다 — 탭을 새로 열거나
 * 브라우저를 재시작해도 그날 안에는 다시 안 뜬다. 만료된 기록은 여기서
 * 지운다(실사용 피드백, 2026-09-10 — "오늘 하루 보지 않기 추가해줘").
 */
const isHiddenForToday = (id: string) => {
  const raw = localStorage.getItem(hiddenUntilKey(id));
  if (!raw) return false;

  const hiddenUntil = Number(raw);
  if (Number.isNaN(hiddenUntil) || Date.now() >= hiddenUntil) {
    localStorage.removeItem(hiddenUntilKey(id));
    return false;
  }
  return true;
};

/**
 * 팝업 캐러셀의 노출 여부·현재 슬라이드·닫기 로직을 소유한다(DESIGN.md
 * `site-popup`). 그리기는 `SitePopup`이 맡는다 — CLAUDE.md §15의 "렌더 전용
 * 컴포넌트 + 오케스트레이션 훅" 구분이다.
 *
 * 여러 개의 활성 팝업이 있으면 캐러셀로 전부 보여준다(실사용 피드백,
 * 2026-09-10 — "팝업 두 개 만드니까 마지막 것만 뜬다"). 이전에는 서버에서
 * 가장 최근 것 하나만 골라 내려줬다.
 *
 * **초기 열림 여부는 `useSyncExternalStore`로 읽는다.** `sessionStorage`/
 * `localStorage`는 서버에 없는 client-only API라, effect 안에서 값을 읽어
 * `setState`하는 방식은 두 가지 문제를 만든다 — 리액트의 "effect 안에서 즉시
 * setState하지 않는다" 권고에 걸리고, 서버 렌더(항상 닫힘)와 첫 클라이언트
 * 렌더 사이에 hydration mismatch가 날 수 있다. `getServerSnapshot`이 서버/
 * 최초 하이드레이션 값을 빈 문자열로 고정해 이 문제를 없앤다.
 *
 * **스냅샷은 "보이는 팝업 id 목록을 이어붙인 문자열"이다**(배열이 아니다).
 * `useSyncExternalStore`는 매 렌더마다 `getSnapshot`을 다시 불러 이전 값과
 * `Object.is`로 비교하는데, 배열을 직접 반환하면 내용이 같아도 매번 새
 * 참조라 "스토어가 계속 바뀐다"고 오인해 무한 렌더링에 빠진다. 문자열(원시값)
 * 비교는 안전하다 — 실제 팝업 객체 배열은 이 문자열을 키로 `useMemo`에서
 * 순수하게(스토리지 접근 없이) 파생시킨다.
 *
 * **닫기는 별도의 렌더 트리거로만 처리한다.** `sessionStorage`/`localStorage`에
 * 쓴다고 리렌더가 자동으로 일어나지 않으므로(같은 탭 안에서는 `storage` 이벤트가
 * 안 뜬다), `bump()`로 강제 리렌더시켜야 `useSyncExternalStore`가 새 스냅샷을
 * 읽는다 — 이 디스패치는 이벤트 핸들러 안에서만 호출되므로 effect 규칙과 무관하다.
 */
export const useSitePopup = (popups: SitePopup[]) => {
  const getSnapshot = useCallback(
    () =>
      popups
        .filter(
          (p) =>
            !sessionStorage.getItem(seenKey(p.id)) && !isHiddenForToday(p.id),
        )
        .map((p) => p.id)
        .join("|"),
    [popups],
  );
  const getServerSnapshot = useCallback(() => "", []);

  const visibleIdsSignature = useSyncExternalStore(
    noopSubscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const visiblePopups = useMemo(() => {
    if (!visibleIdsSignature) return [];
    const visibleIds = new Set(visibleIdsSignature.split("|"));
    return popups.filter((p) => visibleIds.has(p.id));
  }, [popups, visibleIdsSignature]);

  const [index, setIndex] = useState(0);
  const [hideTodayIds, setHideTodayIds] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [, bump] = useReducer((n: number) => n + 1, 0);

  const total = visiblePopups.length;
  const open = total > 0;
  const currentIndex = Math.min(index, Math.max(total - 1, 0));
  const current = visiblePopups[currentIndex] ?? null;

  const goTo = (target: number) => {
    if (total === 0) return;
    setIndex(((target % total) + total) % total);
  };
  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  const setHideToday = (checked: boolean) => {
    if (!current) return;
    const id = current.id;
    setHideTodayIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  /** X·Esc·스크림·CTA 클릭 — 지금 캐러셀에 보이는 것 전부를 이번 세션 동안 닫는다. */
  const dismiss = () => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);

    visiblePopups.forEach((p) => {
      sessionStorage.setItem(seenKey(p.id), "1");
      if (hideTodayIds.has(p.id)) {
        localStorage.setItem(hiddenUntilKey(p.id), String(midnight.getTime()));
      }
    });
    setIndex(0);
    bump();
  };

  const { panelRef } = useModalBehavior({ open, onClose: dismiss });

  return {
    open,
    current,
    index: currentIndex,
    total,
    goTo,
    next,
    prev,
    dismiss,
    hideToday: current ? hideTodayIds.has(current.id) : false,
    setHideToday,
    panelRef,
  };
};
