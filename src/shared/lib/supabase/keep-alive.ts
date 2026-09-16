import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";

/**
 * Supabase Free Plan의 비활성 일시정지를 막는 keep-alive 질의다.
 *
 * **왜 필요한가.** 이 사이트는 공개 페이지를 전부 on-demand revalidate로
 * 정적 서빙하고, `proxy.ts`의 `getClaims()`는 세션 쿠키가 없으면 네트워크를
 * 타지 않는다. 그래서 **익명 방문자는 Supabase를 한 번도 건드리지 않는다** —
 * 트래픽이 있어도 DB는 비활성으로 집계되고, 실제로 반복해서 멈췄다.
 *
 * **하루 1회로는 부족했다.** 2026-12-15에 매일 1회로 넣어 7일을 돌렸고 실행
 * 기록 7건이 전부 성공이었는데도 일시정지 예고 메일이 왔다. Supabase가 보는
 * 것은 활동의 유무가 아니라 양("sufficient activity")이다. 호출 주기를 15분으로
 * 올렸다(`vercel.json`). 근본 해결은 Pro 업그레이드다 — decisions.md 참고.
 *
 * **왜 에러를 삼키지 않는가.** `features/*\/api/queries.ts`는 A-2 폴백 규칙에
 * 따라 조회 실패를 삼키고 빈 배열을 반환한다. 그 덕분에 DB가 멈춰도 FAQ·공지·
 * 팝업·방침이 **조용히 빈 화면**이 될 뿐 어디에도 신호가 남지 않는다. 여기만은
 * 반대로 던진다 — 스케줄 실행 기록에 500으로 남아야 감지기 역할을 한다.
 *
 * 호출자는 `src/app/api/keep-alive/route.ts` 하나다.
 */
export const pingSupabase = async (label: string): Promise<void> => {
  if (!isSupabaseConfigured) {
    throw new Error(
      `Supabase가 설정되지 않아 keep-alive를 보낼 수 없다 (${label})`,
    );
  }

  const supabase = await createClient();

  // 읽는 테이블은 무엇이든 좋지만 anon이 실제로 읽을 수 있어야 한다. `faqs`는
  // "Anyone can read published faqs" 정책이 있다(migration 0002). 행이 0건이어도
  // PostgREST와 Postgres를 거치므로 활동으로 잡힌다 — 중요한 건 `error`다.
  const { error } = await supabase.from("faqs").select("id").limit(1);

  if (error) {
    // 일시정지된 프로젝트는 게이트웨이 단계에서 거절하므로 여기로 떨어진다.
    throw new Error(`Supabase keep-alive 실패 (${label}): ${error.message}`);
  }
};
