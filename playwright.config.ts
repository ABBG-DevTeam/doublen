import { defineConfig, devices } from "@playwright/test";

/**
 * E2E는 **프로덕션 Supabase에 절대 쓰지 않는다** — 그렇다고 Supabase를
 * 완전히 비운 채로 돌리지도 않는다(2026-09-10, plan.md A-10).
 *
 * **관리자(double-n-admin)가 쓰고 이 사이트가 읽는 콘텐츠 4종이 이제
 * 이 사이트의 핵심 화면(`/news`·`/faq`·팝업·`/privacy`)이다.** "Supabase
 * 완전 미설정"은 프로덕션에서 절대 일어나지 않는 상태라, 그걸 e2e의
 * 기본 모드로 두면 이 화면들이 항상 빈 상태만 검사받는다 — 실제로
 * 콘텐츠가 있을 때 제대로 렌더되는지는 한 번도 자동 검증되지 않는다.
 * 미설정 폴백(throw 없이 빈 배열/`null`)은 이미 각 feature의
 * `queries.test.ts`가 유닛 레벨에서 고정하고 있으므로, e2e는 **항상
 * 켜져 있는** 프로덕션의 실제 모습을 검증하는 쪽으로 맞춘다.
 *
 * 그래서 **관리자와 완전히 같은 로컬 Supabase 인스턴스**(`supabase start`,
 * `../double-n-admin`의 e2e도 같은 곳을 본다)에 붙는다. `supabase/seed.sql`의
 * `E2E Fixture ...` 행들을 관리자가 발행한 것처럼 읽는다 — 관리자에서 공지를
 * 작성하면 이 사이트도 똑같은 데이터를 보는 프로덕션 관계를, 로컬에서도
 * "같은 DB"로 그대로 재현하는 것이다.
 *
 * 문의 폼(`partnership-inquiry.spec.ts`)은 이제 실제로 로컬 DB에 쓴다 —
 * **로컬**이므로 프로덕션 문의함을 더럽히지 않는다. 폴백(이메일 안내) 대신
 * 성공 메시지가 뜨는 것이 이제 정상이다.
 *
 * dev 서버를 재사용하지 않고 `.next-e2e`로 따로 빌드하는 이유는 그대로다 —
 * Next 16이 같은 프로젝트의 두 번째 `next dev`를 거부하고, dev 서버는 계속
 * 평소 값(`.env.local`)으로 돌게 둔다.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3217",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run build:e2e && npm run start:e2e",
    url: "http://localhost:3217",
    reuseExistingServer: false,
    timeout: 120_000,
    // 빌드와 start 양쪽 모두에 적용된다. 빌드 타임 인라인(클라이언트 번들)과
    // 런타임 조회(Server Action) 둘 다 이 로컬 DB를 보게 하려면 양쪽에 필요하다.
    // 값은 관리자 리포 playwright.config.ts와 동일하다 — 같은 로컬 Supabase.
    env: {
      GEMINI_API_KEY: "",
      GEMINI_FILE_SEARCH_STORE: "",
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:55321",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
        "sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH",
    },
  },
});
