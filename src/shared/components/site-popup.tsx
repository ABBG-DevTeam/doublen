"use client";

import type { ReactNode } from "react";
import type { SitePopup as SitePopupData } from "@/features/site-popup/types";
import { useSitePopup } from "@/shared/hooks/use-site-popup";
import { pillButton } from "@/shared/ui/pill-button";

type Props = {
  popups: SitePopupData[];
};

const CircularIconButton = ({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="bg-muted hover:bg-border flex size-7 shrink-0 items-center justify-center rounded-full transition-colors"
  >
    {children}
  </button>
);

/**
 * 그리기 전용(CLAUDE.md §15) — 열림 상태·세션 노출·캐러셀 위치·모달 동작은
 * `useSitePopup`이 갖고 있다. DESIGN.md `site-popup`:
 * `nav-scrim`을 그대로 재사용하고(별도 스크림을 만들지 않는다),
 * 카드는 `card-elevated` chrome + Level 2 그림자, **고정된 너비·높이**
 * (실사용 피드백, 2026-09-10 — 활성 팝업이 여러 개면 캐러셀로 보여주고,
 * 사진이 있는 것과 없는 것의 카드 크기가 달라지면 안 된다).
 */
export function SitePopup({ popups }: Props) {
  const {
    open,
    current,
    index,
    total,
    goTo,
    next,
    prev,
    dismiss,
    hideToday,
    setHideToday,
    panelRef,
  } = useSitePopup(popups);

  if (popups.length === 0) return null;

  // 캐러셀이 전부 닫혔을 때도(hidden 상태) 패널 자체는 계속 렌더돼야
  // 포커스 복귀 로직이 작동한다 — 이때 보여줄 내용은 뭐든 상관없다.
  const display = current ?? popups[0];

  return (
    <>
      <div
        aria-hidden="true"
        data-open={open}
        onClick={dismiss}
        className="nav-scrim fixed inset-0 z-40 bg-black/60"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-popup-title"
        tabIndex={-1}
        ref={panelRef}
        hidden={!open}
        className="border-border bg-background fixed inset-x-5 top-1/2 z-50 flex h-[min(34rem,80dvh)] max-w-md -translate-y-1/2 flex-col rounded-xl border p-8 shadow-lg sm:inset-x-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="bg-muted hover:bg-border absolute top-4 right-4 flex size-8 items-center justify-center rounded-full transition-colors"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>

        <h2
          id="site-popup-title"
          className="text-display-sm max-w-[85%] shrink-0"
        >
          {display.title}
        </h2>
        <div
          className="rich-text mt-3 min-h-0 max-w-none flex-1 overflow-y-auto"
          dangerouslySetInnerHTML={{ __html: display.bodyHtml }}
        />

        {total > 1 && (
          <div className="mt-4 flex shrink-0 items-center justify-center gap-3">
            <CircularIconButton onClick={prev} label="Previous announcement">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 4l-6 6 6 6" />
              </svg>
            </CircularIconButton>

            <div
              className="flex items-center gap-2"
              aria-label="Popup pagination"
            >
              {Array.from({ length: total }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to announcement ${i + 1} of ${total}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`size-2 rounded-full transition-colors ${
                    i === index ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <CircularIconButton onClick={next} label="Next announcement">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 4l6 6-6 6" />
              </svg>
            </CircularIconButton>
          </div>
        )}

        <div className="mt-6 flex min-h-[2.875rem] shrink-0 flex-wrap items-center justify-between gap-4">
          <label className="text-body-sm text-muted-foreground flex items-center gap-2">
            <input
              type="checkbox"
              checked={hideToday}
              onChange={(event) => setHideToday(event.target.checked)}
              className="border-border size-4 rounded"
            />
            Don&apos;t show again today
          </label>

          {display.linkUrl && display.linkLabel && (
            <a
              href={display.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className={pillButton("primary")}
            >
              {display.linkLabel}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
