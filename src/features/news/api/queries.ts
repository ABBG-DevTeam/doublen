import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";
import type { Announcement } from "@/features/news/types";

/**
 * 발행된 공지만 최신순으로 읽는다(plan.md A-2). 관리자가 쓰고 이 사이트가
 * 읽는 첫 사례라 폴백 규칙을 코드보다 먼저 고정한다: **조회 실패 시 throw
 * 하지 않고 빈 배열.** 이 페이지에 "에러 화면"은 없다 — 공지가 하나도 없는
 * 것처럼 보이는 편이, 사이트 전체가 죽는 것보다 낫다.
 *
 * RLS가 `published = true`인 행만 anon에 공개하므로 여기서 다시 필터링하지
 * 않는다(그렇다고 믿고 필터를 생략하면 안 되지만, 이중 검사는 DB 쪽
 * `schema.test.ts`류가 아니라 이 계층의 책임이 아니다).
 */
export const getPublishedAnnouncements = async (): Promise<Announcement[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("announcements")
      .select("id, title, excerpt, body_html, published_at")
      .order("published_at", { ascending: false });

    if (error || !data) return [];

    return data.map((row) => ({
      id: row.id,
      title: row.title,
      excerpt: row.excerpt,
      bodyHtml: row.body_html,
      publishedAt: row.published_at as string,
    }));
  } catch {
    return [];
  }
};
