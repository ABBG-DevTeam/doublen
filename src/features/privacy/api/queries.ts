import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";
import type { PrivacyVersion } from "@/features/privacy/types";

/**
 * 가장 최근 발행 버전 하나를 읽는다(`effective_date desc, created_at desc`
 * 첫 행 — SQL 0002 파일 주석과 같은 규칙).
 *
 * A-2 폴백 규칙 중 **이 조회만 예외**다(plan.md). 다른 콘텐츠는 없으면
 * 빈 배열이지만, 개인정보처리방침은 법적 문서라 빈 화면일 수 없다 —
 * 관리자가 아직 아무 버전도 발행하지 않았으면 `null`을 돌려주고,
 * `app/privacy/page.tsx`가 코드에 박아둔 기본 문안으로 대체한다.
 */
export const getLatestPrivacyVersion =
  async (): Promise<PrivacyVersion | null> => {
    if (!isSupabaseConfigured) return null;

    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("privacy_versions")
        .select("effective_date, body_html")
        .order("effective_date", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error || !data) return null;

      return {
        effectiveDate: data.effective_date,
        bodyHtml: data.body_html,
      };
    } catch {
      return null;
    }
  };
