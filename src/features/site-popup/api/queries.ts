import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";
import type { SitePopup } from "@/features/site-popup/types";

type PopupRow = {
  id: string;
  title: string;
  body_html: string;
  link_url: string | null;
  link_label: string | null;
  starts_at: string | null;
  ends_at: string | null;
};

/**
 * 노출 창(`starts_at`~`ends_at`) 안에 있는 팝업을 **전부** 고른다. 예전에는
 * 가장 최근 것 하나만 골랐는데(plan.md A-5), 관리자가 팝업을 여러 개 발행하면
 * 나머지가 조용히 묻히는 게 아니라 캐러셀로 다 보여야 한다는 실사용 피드백
 * (2026-09-10)으로 바꿨다. `rows`는 이미 `created_at desc`로 정렬돼 들어온다고
 * 가정한다 — 결과도 최신 발행 순이다.
 *
 * `now`를 인자로 받는 이유는 순수 함수로 테스트하기 위해서다 — 시간창
 * 경계(시작 직전/직후, 종료 직전/직후) 검증에 실제 시계가 끼어들면 테스트가
 * 불안정해진다.
 */
export const pickActivePopups = (rows: PopupRow[], now: number): PopupRow[] =>
  rows.filter((row) => {
    const startsAt = row.starts_at ? new Date(row.starts_at).getTime() : null;
    const endsAt = row.ends_at ? new Date(row.ends_at).getTime() : null;
    if (startsAt !== null && now < startsAt) return false;
    if (endsAt !== null && now > endsAt) return false;
    return true;
  });

/**
 * 지금 노출해야 할 팝업을 전부 읽는다. 팝업 테이블은 한 화면 분량이라
 * (SQL 주석) 전부 읽어와 `pickActivePopups`로 이 계층에서 필터링한다 —
 * `starts_at`/`ends_at`이 NULL이면 "제한 없음"이라 PostgREST 필터
 * 문자열로 표현하려면 or() 체인이 늘어지는데, 행이 적어 이득이 없다.
 *
 * 조회 실패·미설정이면 빈 배열 — 팝업이 없다는 뜻으로 다룬다(throw하지
 * 않는다, A-2 폴백 규칙).
 */
export const getActivePopups = async (): Promise<SitePopup[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("popups")
      .select(
        "id, title, body_html, link_url, link_label, starts_at, ends_at, created_at",
      )
      .order("created_at", { ascending: false });

    if (error || !data) return [];

    return pickActivePopups(data, Date.now()).map((row) => ({
      id: row.id,
      title: row.title,
      bodyHtml: row.body_html,
      linkUrl: row.link_url,
      linkLabel: row.link_label,
    }));
  } catch {
    return [];
  }
};
