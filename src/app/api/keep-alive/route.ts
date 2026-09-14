import { handleSchedule } from "@vercel/schedules";
import { pingSupabase } from "@/shared/lib/supabase/keep-alive";

/**
 * 주기적으로 Supabase에 질의를 보내 Free Plan의 비활성 일시정지를 막는다.
 * 실제 질의와 그 근거는 `shared/lib/supabase/keep-alive.ts`에 있다.
 *
 * **왜 15분인가.** 처음에는 매일 03:00 KST 1회였다. 그 설정으로 7일을 돌려
 * 실행 기록이 7건 전부 `succeeded`였는데도 2026-12-22에 Supabase가 일시정지
 * 예고 메일을 보냈다. 메일의 표현은 "충분한 활동(sufficient activity)을 7일
 * 넘게 보지 못했다"이지 "활동이 없었다"가 아니다. 하루 한 번은 활동으로
 * 집계되더라도 충분량에 못 미친다. 임계값이 공개돼 있지 않아 15분(일 96회)은
 * 추정이며, 다음 예고 메일이 오는지로만 확인된다.
 *
 * **이것이 근본 해결책은 아니다.** Supabase가 공식적으로 제시하는 답은 Pro
 * 업그레이드다(예고 메일 본문에도 그렇게 적혀 있다). 여기서 빈도를 올리는 것은
 * 비용 결정이 날 때까지의 임시 조치다. decisions.md [2026-12-22] 참고.
 *
 * **비밀값이 없는 이유.** Vercel Schedules의 `function` 타깃이라 공개 URL이
 * 없고 스케줄러만 호출할 수 있다. `path` 타깃이었다면 `CRON_SECRET`을 두고
 * 매 요청 대조해야 했다. 설정은 `vercel.json`의 `schedules.supabase-keep-alive`.
 *
 * 성공을 로그로 남기지 않는다 — 하루 96건이면 함수 로그가 이것만으로 찬다.
 * 성공 여부는 `vercel schedules executions list supabase-keep-alive`가 센다.
 */
export const POST = handleSchedule(async (metadata) => {
  await pingSupabase(`${metadata.name}/${metadata.executionId}`);
});
