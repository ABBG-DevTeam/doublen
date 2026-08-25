import { test as base } from "@playwright/test";

/**
 * 전역 팝업(A-5)이 이제 매 첫 방문마다 뜬다 — 관리자가 발행한 콘텐츠를
 * 로컬 Supabase로 실제로 보게 됐기 때문이다(A-10). 팝업 자체의 동작을
 * 검증하는 `site-popup.spec.ts`를 **제외한** 모든 스펙은 팝업이 화면을
 * 가려 클릭·포커스 검증을 방해하지 않도록, 매 페이지 로드 전에 세션
 * 스토리지를 미리 채워 "이미 봤다"로 만든다.
 *
 * 픽스처 id(`44444444-...-444441`)는 `supabase/seed.sql`의 `E2E Fixture
 * Popup`과 반드시 같은 값이어야 한다.
 */
const FIXTURE_POPUP_ID = "44444444-4444-4444-4444-444444444441";

export const test = base.extend({
  // Playwright의 fixture 콜백 두 번째 인자는 관례상 `use`라고 부르지만
  // 이름은 위치 기반이라 자유롭다 — eslint-plugin-react-hooks가 React의
  // `use()` 훅으로 오인해 오탐하므로 다른 이름을 쓴다.
  page: async ({ page }, runTest) => {
    await page.addInitScript((id) => {
      sessionStorage.setItem(`dn-popup-seen:${id}`, "1");
    }, FIXTURE_POPUP_ID);
    await runTest(page);
  },
});

export { expect } from "@playwright/test";
