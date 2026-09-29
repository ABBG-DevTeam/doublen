/**
 * 에셋 경로의 단일 소스.
 *
 * 출처: 기존 벽돌곱창 공식 사이트(고객사 자산)에서 추출해 편집했다.
 * 편집 내용은 DESIGN.md "에셋 처리 이력" 참고 — 후처리로 얹혀 있던 한글
 * 오버레이(매장명 배지, 태그라인)를 크롭으로 제거했다.
 *
 * 사진에 담긴 간판·메뉴판의 한글은 실제 매장의 물리적 현실이므로 제거하지
 * 않는다. 한국 브랜드라는 진정성이 해외 파트너에게는 오히려 근거가 된다.
 */
export const ASSETS = {
  /** 벽돌곱창 간판 4블록. 투명 배경. 태그라인 제거함. */
  signboard: "/brand/byeokdol-gopchang-signboard.png",
  /** 주철팬 곱창 모리 — 투명 배경이라 흰/검정 배경에 그대로 얹힌다. */
  dishHero: "/photos/dish-hero.png",
  dishes: ["/photos/dish-01.jpg", "/photos/dish-02.jpg", "/photos/dish-03.jpg"],
  /** 매장 외관/전면. 상단 배지를 크롭해 약 2:1 스트립이 됐다. */
  stores: [
    "/photos/store-01.jpg",
    "/photos/store-02.jpg",
    "/photos/store-03.jpg",
    "/photos/store-04.jpg",
  ],
} as const;

/**
 * 매장 사진별 대체 텍스트. 페이지마다 사진을 골라 쓰므로 문구를 여기에 모은다 —
 * 예전처럼 `storefront ${i + 1}`로 생성하면 네 장이 서로 다른 장면인데 스크린
 * 리더에는 전부 같은 말로 들린다 (CLAUDE.md §24).
 */
export const STORE_ALT: Readonly<Record<string, string>> = {
  [ASSETS.stores[0]]:
    "Diners filling the outdoor tables of a BYEOKDOL GOPCHANG store at night",
  [ASSETS.stores[1]]:
    "A BYEOKDOL GOPCHANG storefront at night, the counter visible through the window",
  [ASSETS.stores[2]]:
    "A BYEOKDOL GOPCHANG storefront on a Korean street, menu boards out on the pavement",
  [ASSETS.stores[3]]:
    "A BYEOKDOL GOPCHANG storefront on opening day, lined with congratulatory flower stands",
};

/**
 * 스톡 사진. **고객사 자산이 아니다** — 그래서 `ASSETS`와 분리한다.
 *
 * 이 사이트는 "27개점 폐업률 0%"를 근거로 마스터 파트너를 모집한다. 매장·음식·
 * 직원 자리에 남의 사진을 넣으면 라이선스와 무관하게 그 근거를 위조하는 셈이고,
 * 파트너 실사에서 바로 드러난다. 그래서 스톡은 **주장을 하지 않는 자리**에만
 * 쓴다 — 실제 도시 풍경(서울·호치민)과 추상 텍스처(숯불).
 *
 * 규칙과 금지 자리는 `DESIGN.md`의 "스톡 사진 사용 규칙"에 있고,
 * `assets.test.ts`가 출처·라이선스 누락을 막는다.
 */
type StockAsset = {
  src: string;
  /** 대체 텍스트. **"우리 매장/우리 음식"이라고 쓰지 않는다.** */
  alt: string;
  /** CC0 또는 퍼블릭 도메인만 쓴다 — 출처 표기 의무가 없어야 한다. */
  license: string;
  /** 원본 페이지. 라이선스를 나중에 다시 확인할 수 있어야 한다. */
  sourceUrl: string;
  /** 어디에 쓰기로 했는지. 다른 자리로 옮기려면 위 규칙을 먼저 확인한다. */
  usage: string;
};

export const STOCK = {
  seoulSkyline: {
    src: "/photos/stock/seoul-songpa.jpg",
    alt: "Songpa-gu, Seoul, at sunset, seen from above with Seokchon Lake on the left",
    license: "CC0 1.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Seoul_Songpagu_sunset.jpg",
    usage: "/contact 본사 섹션 — 본사가 있는 지역이지 본사 건물이 아니다",
  },
  hoChiMinhCity: {
    src: "/photos/stock/ho-chi-minh-city.jpg",
    alt: "The Ho Chi Minh City skyline seen across the Saigon River",
    license: "CC0 1.0",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=150700866",
    usage:
      "홈 Global reach 밴드 — 진출을 논의 중인 시장의 풍경이지 매장이 아니다",
  },
  charcoal: {
    src: "/photos/stock/charcoal-embers.jpg",
    alt: "",
    license: "CC0 1.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Glowing_Embers_(Unsplash).jpg",
    usage:
      "StatBand 배경 텍스처 — 추상이라 아무 주장도 하지 않는다. 장식이므로 alt는 빈 문자열",
  },
} as const satisfies Readonly<Record<string, StockAsset>>;
