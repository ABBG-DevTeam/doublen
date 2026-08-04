"use client";

import Link from "next/link";
import { isNavItemActive, NAV_ITEMS, ROUTES } from "@/shared/constants/routes";
import { useNavDrawer } from "@/shared/hooks/use-nav-drawer";
import { pillButton } from "@/shared/ui/pill-button";

type Props = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

/**
 * DESIGN.md `nav-drawer` — `lg:` 미만에서 오른쪽에서 밀려 들어오는 네비.
 *
 * 이전에는 헤더 아래로 목록이 펼쳐지는 아코디언이었는데, 본문을 밀어내지
 * 않고 그 위에 얹히기만 해서 **메뉴가 아니라 페이지에 내용이 추가된 것처럼**
 * 보였다. 덮는다는 사실을 화면이 말해주지 않으면 층이 생기지 않는다 —
 * 스크림이 그 말을 한다.
 *
 * 열고 닫는 동작(Esc·포커스·스크롤 잠금·데스크톱 복귀)은 전부
 * `useNavDrawer`에 있다. 여기는 그리기만 한다.
 *
 * 진입/이탈 전환은 `globals.css`의 `.nav-scrim` / `.nav-drawer`가 갖는다.
 * `hidden` 속성 대신 `visibility`를 닫을 때만 지연시키는 방식이라, 닫히는
 * 동안 화면에 남아 있으면서도 닫힌 뒤에는 스크린리더·포커스·Playwright
 * 모두에게 **진짜로 숨겨진다**.
 */
export function MobileNavDrawer({ open, onClose, pathname }: Props) {
  const { panelRef } = useNavDrawer({ open, onClose });

  return (
    <>
      {/* 스크림 자체는 읽을 것이 없으므로 접근성 트리에서 뺀다. 마우스는
          여기를 눌러 닫고, 키보드는 Esc로 닫는다(`useNavDrawer`). */}
      <div
        aria-hidden="true"
        data-open={open}
        onClick={onClose}
        // `mobile-nav-scrim`은 e2e에서 `SitePopup`의 스크림과 구분하기 위한
        // 식별용 클래스다(둘 다 `.nav-scrim`의 트랜지션을 공유한다).
        className="nav-scrim mobile-nav-scrim fixed inset-0 z-40 bg-black/60 lg:hidden"
      />

      <div
        id="mobile-nav"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open}
        tabIndex={-1}
        className="nav-drawer bg-background border-border fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l outline-none lg:hidden"
      >
        {/* 헤더와 같은 높이의 줄을 두어 닫기 버튼이 햄버거가 있던 자리에
            그대로 온다. 열고 닫을 때 버튼이 튀지 않는다. */}
        <div className="border-border flex h-16 shrink-0 items-center justify-end border-b px-5 md:h-20">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={pillButton("iconToggle")}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="block size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M5 5 15 15M15 5 5 15" />
            </svg>
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  {active && (
                    // 행 왼쪽에 매달리는 바. ul의 px-5 바깥으로 나가 목록
                    // 텍스트 정렬을 흐트러뜨리지 않는다
                    <span
                      aria-hidden="true"
                      className="bg-ember rounded-pill absolute top-3 bottom-3 -left-3 w-0.5"
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={onClose}
                    className="text-body-lg block py-3"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA는 목록 끝이 아니라 드로어 바닥에 고정한다. 링크가 4개뿐이라
            목록 바로 아래에 두면 pill 밑으로 빈 공간이 크게 남아 떠 보인다.
            바닥에 붙이면 "머리 / 목록 / 행동"으로 구조가 읽히고, 나중에
            링크가 늘어 목록이 스크롤돼도 CTA는 그대로 보인다.

            헤더 줄과 같은 hairline으로 목록과 갈라 둔다. `shrink-0`이라
            목록이 길어져도 이 줄은 눌리지 않는다. */}
        <div className="border-border shrink-0 border-t px-5 py-4">
          <Link
            href={ROUTES.contact}
            aria-current={
              isNavItemActive(pathname, ROUTES.contact) ? "page" : undefined
            }
            onClick={onClose}
            className={pillButton("primary", "w-full")}
          >
            Contact us
          </Link>
        </div>
      </div>
    </>
  );
}
