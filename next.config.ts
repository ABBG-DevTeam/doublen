import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * E2E는 dev 서버가 아니라 별도로 빌드한 프로덕션 서버에 붙는다
   * (`playwright.config.ts` 참고). 그 빌드가 `.next`를 덮으면 개발자가 띄워둔
   * dev 서버가 깨지므로, 빌드 산출물 디렉터리를 환경변수로 분리한다.
   * 기본값은 그대로 `.next`이고, e2e만 `.next-e2e`를 쓴다.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  images: {
    /**
     * Next 16은 `quality`를 화이트리스트로 제한한다 — 여기 없는 값을 컴포넌트에
     * 넘기면 무시된다. 기본값 75는 디테일이 많은 도시 사진(`/contact` 송파구
     * 항공샷)에서 눈에 보이게 뭉갠다. 실측 근거는 DESIGN.md
     * "스톡 사진 출처 기록" 참고.
     *
     * 82는 사진용, 75는 그 외 기본값으로 남긴다. 82를 고른 근거는 1:1 비교에서
     * q88과 차이가 보이지 않았기 때문이다 — 그 위로는 용량만 커진다.
     */
    qualities: [75, 82],
  },
};

export default nextConfig;
