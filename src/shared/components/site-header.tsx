"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/shared/constants/company";
import { LogoMark } from "@/shared/components/logo-mark";
import { MobileNavDrawer } from "@/shared/components/mobile-nav-drawer";
import { isNavItemActive, NAV_ITEMS, ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/utils";
import { pillButton } from "@/shared/ui/pill-button";

/**
 * DESIGN.md navigation: 흰 캔버스 위 얇은 경계, 인라인 링크는 body-md,
 * 우측 1차 CTA는 검정 pill. 햄버거는 `lg:`(1024px) 미만에서 쓴다 — `md:`
 * (768px)에서 인라인으로 펴면 워드마크 183px + 네비 420px + CTA 111px가
 * 컨테이너 내부 폭 713px를 꽉 채워 네비와 CTA 간격이 0px가 된다(실측).
 * 링크 간격을 줄여 맞추는 대신 브레이크포인트를 올렸다 — DESIGN.md
 * "반응형 브레이크포인트" 표와 결정 로그 참고.
 *
 * 로고 에셋이 없어 현재는 `LogoMark`(파비콘과 같은 타입 기반 "NN" 마크) +
 * 회사명 워드마크로 대체한다(DESIGN.md "알려진 공백" 참고).
 *
 * **로고를 붙이며 `lg:`(1024px) 경계의 폭 예산이 다시 빠듯해졌다**
 * (2026-09-11). 워드마크가 그만큼 넓어진 만큼 네비 링크 간격을
 * `gap-7`→`gap-6`로 줄여 상쇄했다 — `e2e/navigation.spec.ts`의 1024px
 * 겹침 테스트가 이 예산을 실측으로 고정한다.
 *
 * `lg:` 미만에서는 목록을 헤더 아래에 펼치지 않고 오른쪽 드로어로 연다
 * (DESIGN.md `nav-drawer`). 아코디언은 본문을 밀어내지 않고 얹히기만 해서
 * "메뉴가 열렸다"가 아니라 "내용이 늘었다"로 읽혔다 — 스크림이 층을 만든다.
 * 이 헤더는 열림 상태만 갖고, 그리기는 `MobileNavDrawer`가, 모달 동작은
 * `useNavDrawer`가 맡는다.
 *
 * 햄버거는 여는 쪽만 담당한다. 닫기 버튼은 드로어 안에 있고 같은 자리에
 * 오도록 드로어 상단 줄의 높이를 헤더와 맞춰 두었다.
 *
 * 현재 페이지 표시는 DESIGN.md `nav-link-active`를 따른다 — 데스크톱은 라벨
 * 아래 ember 바, 모바일은 행 왼쪽 ember 바, 양쪽 모두 `aria-current="page"`.
 * 굵기를 바꾸지 않는 이유도 그 스펙에 적어 두었다(라벨 폭이 변하면 페이지를
 * 옮길 때마다 네비가 흔들린다).
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="border-border bg-background sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        {/* 회사 사이트이므로 워드마크는 회사명이고, 벽돌곱창 간판은 브랜드
            자산이라 헤더에 함께 두지 않는다(브랜드 섹션에서 쓴다).
            로고 원본이 없어 타입 기반 워드마크를 쓴다 — DESIGN.md "알려진 공백". */}
        <Link
          href={ROUTES.home}
          className="text-display-sm flex items-center gap-1 tracking-tight"
          onClick={() => setOpen(false)}
        >
          <LogoMark size={20} />
          {COMPANY.nameEn}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-body-md hover:text-foreground relative transition-colors",
                      active ? "text-foreground" : "text-body",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="bg-ember rounded-pill absolute inset-x-0 -bottom-1.5 h-0.5"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* 세로 패딩은 DESIGN.md `button-primary`의 `{spacing.md}`(12px)다.
              `body-md-strong`의 행간 20px과 합쳐 44px 터치 타깃이 나온다 —
              토큰 매핑 전에는 행간이 24px로 새어 py-2.5(10px)로도 44px가
              나왔지만, 매핑을 고치자 40px로 줄어 스펙 값으로 맞췄다.

              CTA는 활성 표시를 시각적으로 넣지 않는다 — 이미 검정 pill이라
              더 강조할 여지가 없고, 색을 바꾸면 1차 CTA 위계가 흔들린다.
              대신 스크린리더에는 현재 페이지임을 알린다 */}
          <Link
            href={ROUTES.contact}
            aria-current={
              isNavItemActive(pathname, ROUTES.contact) ? "page" : undefined
            }
            className={pillButton("primary", "max-lg:hidden")}
          >
            Contact us
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={pillButton("iconToggle", "lg:hidden")}
          >
            {/* 텍스트 글리프(☰)가 아니라 SVG다. 글리프는 폰트 폴백에 따라
                크기가 제각각이고, 실제로 46px 원 안에서 아이콘만 작아
                보였다. `block`이라 부모 높이가 행간이 아니라 이 20px에
                직접 걸린다 — 12 + 20 + 12 + 테두리 2 = 46px */}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="block size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M1.5 5h17M1.5 10h17M1.5 15h17" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNavDrawer
        open={open}
        onClose={() => setOpen(false)}
        pathname={pathname}
      />
    </header>
  );
}
