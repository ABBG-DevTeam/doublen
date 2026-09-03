/** 관리자(double-n-admin)의 `announcements` 테이블 행 중 이 사이트가 쓰는 필드. */
export type Announcement = {
  id: string;
  title: string;
  excerpt: string | null;
  bodyHtml: string;
  publishedAt: string;
};
