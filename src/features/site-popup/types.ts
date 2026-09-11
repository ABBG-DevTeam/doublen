/** 관리자(double-n-admin)의 `popups` 테이블 행 중 이 사이트가 쓰는 필드. */
export type SitePopup = {
  id: string;
  title: string;
  bodyHtml: string;
  linkUrl: string | null;
  linkLabel: string | null;
};
