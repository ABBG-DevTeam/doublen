/**
 * 순회 센서(copy-voice·contrast·content-overlap)가 공유하는 페이지 목록의
 * 단일 소스다(plan.md A-11). 예전에는 세 spec에 각자 복사돼 있어서 새
 * 페이지가 생길 때마다 세 곳을 따로 고쳐야 했고, 실제로 하나씩 놓치는
 * 사고가 있었다.
 *
 * 두 목록으로 나누는 이유는 개수가 아니라 **콘텐츠 소유자**다:
 * - `STATIC_MARKETING_PAGES` — 이 리포 코드에 카피가 고정된 페이지. AI
 *   말투 규칙(`copy-voice`)과 주장 중복 규칙(`content-overlap`)의 대상이다.
 * - `ADMIN_CONTENT_PAGES` — 관리자(double-n-admin)가 발행한 자유 텍스트를
 *   그대로 렌더하는 페이지. 관리자가 em dash를 썼다고 이 사이트 코드에
 *   문제가 있는 게 아니므로, 카피 톤·주장 중복 규칙의 대상이 **아니다**
 *   (2026-09-10에 실제로 이 규칙을 적용했다가 관리자 픽스처 제목의 em dash에
 *   오탐이 나서 뺐다). 색 대비(`contrast`)는 콘텐츠 출처와 무관하게 항상
 *   지켜야 하므로 이 목록도 함께 검사한다.
 *
 * 새 정적 마케팅 페이지가 생기면 `STATIC_MARKETING_PAGES`에, 관리자
 * 콘텐츠 화면이 생기면 `ADMIN_CONTENT_PAGES`에 추가한다 — 그러면 세
 * spec이 모두 자동으로 따라온다(contrast는 둘 다, 나머지는 정적만).
 */
export const STATIC_MARKETING_PAGES = [
  "/",
  "/about",
  "/brands",
  "/system",
  "/partnership",
  "/contact",
] as const;

export const ADMIN_CONTENT_PAGES = ["/privacy", "/news", "/faq"] as const;
