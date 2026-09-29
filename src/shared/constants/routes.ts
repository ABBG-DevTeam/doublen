/** 경로 문자열 상수. 컴포넌트에 "/brands" 같은 리터럴을 흩뜨리지 않는다. */
export const ROUTES = {
  home: "/",
  about: "/about",
  brands: "/brands",
  system: "/system",
  partnership: "/partnership",
  /** 관리자(double-n-admin)가 공지를 발행하는 목록 페이지(A-3, 2026-09-10). */
  news: "/news",
  /** 관리자가 FAQ를 발행하는 아코디언 페이지(A-4, 2026-09-10). */
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy",
} as const;

/**
 * 상단 네비게이션 순서. partnership이 이 사이트의 핵심 전환 경로다.
 *
 * **FAQ까지 6개를 실제로 1024px(`lg:` 브레이크포인트)에서 실측했다** —
 * 두 줄로 접힐 거라는 우려(plan.md A-4)와 달리 한 줄을 유지했다. 다만
 * 네비-CTA 간격이 29px로, 4개였을 때보다 훨씬 좁아졌다(`e2e/
 * navigation.spec.ts`의 "네비와 CTA가 겹치지 않는다"가 요구하는
 * 24px 최소 기준을 겨우 넘는다). **라벨을 더 추가하거나 폰트가
 * 바뀌면 이 여유가 먼저 없어진다** — 그 테스트가 통과하는 한은 안전하다.
 *
 * **News·FAQ의 순서는 2026-09-10에 다시 정했다.** 처음엔 구현한 순서
 * (News → FAQ)를 그대로 파트너십 뒤에 붙였을 뿐 근거가 없었다. FAQ
 * ("Common questions from prospective partners")는 파트너십을 소개한
 * 직후 남은 의문을 바로 풀어주는 자리가 맞고, News는 회사 전반의 소식이라
 * 성격이 달라 Contact 직전(맨 끝)이 자연스럽다.
 */
export const NAV_ITEMS = [
  { href: ROUTES.about, label: "About us" },
  { href: ROUTES.brands, label: "Our brands" },
  { href: ROUTES.system, label: "Our system" },
  { href: ROUTES.partnership, label: "Global partnership" },
  { href: ROUTES.faq, label: "FAQ" },
  { href: ROUTES.news, label: "News" },
] as const;

/**
 * 헤더의 "현재 페이지" 표시 판정. 판정 규칙을 컴포넌트에 인라인으로 두지 않는
 * 이유는 두 곳(데스크톱 인라인 네비 / 모바일 메뉴)에서 같은 답이 나와야 하고,
 * 틀렸을 때 화면을 봐야만 알 수 있는 종류의 버그이기 때문이다.
 *
 * 하위 경로도 활성으로 본다(`/brands/x` → Our brands). **홈만 예외**다 —
 * `/`는 모든 경로의 접두사라 접두사 규칙을 적용하면 모든 페이지에서 홈이
 * 활성이 된다. `routes.test.ts`가 이 경계들을 검사한다.
 */
export const isNavItemActive = (pathname: string, href: string) =>
  href === ROUTES.home
    ? pathname === ROUTES.home
    : pathname === href || pathname.startsWith(`${href}/`);

/**
 * 사이트맵에 넣을 경로. `ROUTES`를 직접 스프레드하지 않고 나열하는 이유는
 * 앞으로 `ROUTES`에 페이지 없는 항목이 추가될 수 있어서다 — 없는 URL을
 * 사이트맵에 올리면 검색 엔진에 404를 제출하는 셈이다. `routes.test.ts`가
 * 여기 있는 모든 경로에 실제 `page.tsx`가 있는지 검사한다.
 */
export const SITEMAP_ROUTES = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.brands,
  ROUTES.system,
  ROUTES.partnership,
  ROUTES.news,
  ROUTES.faq,
  ROUTES.contact,
  ROUTES.privacy,
] as const;
