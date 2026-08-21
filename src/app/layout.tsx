import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getActivePopups } from "@/features/site-popup/api/queries";
import { SiteHeader } from "@/shared/components/site-header";
import { SiteFooter } from "@/shared/components/site-footer";
import { SitePopup } from "@/shared/components/site-popup";
import { ChatWidget } from "@/features/chat/chat-widget";
import { SITE_URL } from "@/shared/lib/env";
import "./globals.css";

/**
 * DESIGN.md: UberMove/UberMoveText는 독점 폰트이므로 원본 문서가 권장한
 * 대체안 Inter를 쓴다. 영어 전용 사이트라 한글 서브셋 부담이 없다.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_TITLE = "Double N Corporation — Korean F&B franchise, going global";
/**
 * "data-driven site selection system"이었던 것을 고쳤다 — 사업계획서의 AI
 * 상권분석 SaaS는 별개 사업 라인이라 사이트에 옮기지 않기로 했고(CLAUDE.md §7),
 * `/system` 본문도 그 원칙에 맞춰 수작업 노하우로만 서술했는데 메타 설명에만
 * 자동화를 암시하는 표현이 남아 있었다. 본문이 실제로 말하는 것과 맞춘다.
 */
const SITE_DESCRIPTION =
  "Double N Corporation builds and scales Korean F&B franchise brands. 27 stores, zero closures, and a site selection discipline that repeats. Now expanding into Southeast Asia.";

/**
 * `metadataBase`가 있어야 OG 이미지·canonical이 절대 URL로 해석된다. 값은
 * 환경변수로 빼서, 고객사 도메인이 붙어도 코드를 고치지 않게 했다
 * (shared/lib/env.ts의 SITE_URL).
 *
 * openGraph/twitter를 명시하는 이유: 파트너에게 링크를 보내는 것이 이 사이트의
 * 주 유통 경로인데, 없으면 미리보기가 빈 박스로 뜬다. 이미지는
 * `app/opengraph-image.tsx`가 생성한다.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Double N Corporation",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Double N Corporation",
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

/**
 * 콘텐츠는 영어만 사용한다 (DESIGN.md "영어 전용 규칙"). lang="en" 고정.
 *
 * `getActivePopups()`을 루트에서 호출하는 이유는 팝업이 전 페이지 공통이기
 * 때문이다(A-5) — 페이지마다 반복해서 부르지 않는다. 조회 실패·미설정이면
 * 빈 배열이라(A-2 폴백 규칙) `SitePopup`은 그냥 아무것도 그리지 않는다.
 */
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const popups = await getActivePopups();

  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {/* reveal은 초기 상태가 opacity:0이라 JS 없이는 콘텐츠가 보이지 않는다.
            스크립트가 꺼진 환경에서는 애니메이션을 포기하고 전부 노출한다 —
            움직임보다 읽히는 것이 먼저다. */}
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; clip-path: none !important; } .map-arc { stroke-dashoffset: 0 !important; }`}</style>
        </noscript>
        <div aria-hidden="true" className="motion-progress" />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ChatWidget />
        <SitePopup popups={popups} />
      </body>
    </html>
  );
}
