import { ASSETS, STOCK } from "@/shared/constants/assets";

/**
 * 회사 정보의 단일 소스. 사업계획서와 기존 벽돌곱창 사이트에서 확인한 값이며,
 * 영어 전용 사이트이므로 표기도 영문으로 고정한다 (DESIGN.md "영어 전용 규칙").
 *
 * 실적 수치는 2026년 기준이다. 갱신되면 이 파일만 고친다.
 */
export const COMPANY = {
  nameEn: "Double N Corporation",
  legalNameEn: "Double N Corporation Co., Ltd.",
  foundedYear: 2021,
  ceoEn: "Kwanwoo Kim",
  email: "double-n@double-n.co.kr",
  phone: "1551-5035",
  addressEn:
    "13F, SK V1 Building B, 128 Beopwon-ro, Songpa-gu, Seoul, Republic of Korea",
  businessRegistrationNo: "110-88-02297",
} as const;

type KeyStat = {
  value: string;
  label: string;
  note: string;
  /** ember로 강조할 항목. 밴드에서 하나만 켜야 강조가 살아난다. */
  emphasis?: boolean;
  /**
   * 스크롤 진입 시 0부터 세어 올리는 카운트업 대상.
   *
   * **"쌓이는 수량"에만 켠다.** 기본값(꺼짐)이 안전한 쪽이라 opt-in이다 —
   * 카운트업은 중간값을 화면에 그대로 보여주므로, 수량이 아닌 값에 켜면
   * 잠깐이지만 **거짓 정보**가 노출된다:
   * - 연도(2021)는 중간에 "528", "2017" 같은 존재하지 않는 창립연도가 뜬다
   * - 폐업률 "0%"는 목표값이 0이라 셀 것이 없다 (가짜 시작값을 지어내면
   *   없는 데이터를 만드는 셈)
   *
   * `company.test.ts`가 이 규칙을 기계로 검사한다. (DESIGN.md 결정 로그)
   */
  countUp?: boolean;
};

/**
 * 운영 중인 매장 수. `KEY_STATS`와 `StoreTally`가 같은 값을 말해야 하므로
 * 숫자를 두 곳에 적지 않고 여기서 가져간다 — `company.test.ts`가 대조한다.
 */
export const STORE_COUNT = 27;

/**
 * 파트너 설득의 핵심 근거. 검정 밴드(stat-band)에 싣는다.
 * 출처: 매장 수는 고객사 제공 2026년 기준, 그 외 수치는 사업계획서 — 수치를 바꿀 때는 근거를 함께 확인한다.
 */
export const KEY_STATS: readonly KeyStat[] = [
  {
    value: String(STORE_COUNT),
    label: "Stores in operation",
    note: "Company-owned and franchised",
    countUp: true,
  },
  {
    value: "0%",
    label: "Closure rate",
    note: "No store has ever closed",
    emphasis: true,
  },
  {
    value: "13",
    label: "Patents & trademarks",
    note: "Registered in Korea",
    countUp: true,
  },
  { value: "2021", label: "Founded", note: "Seoul, Republic of Korea" },
];

/** 지도 위 한 점. 경위도이며 `world-geo.ts`의 `project`가 화면 좌표로 바꾼다. */
export type GeoPoint = { readonly lon: number; readonly lat: number };

type Market = {
  country: string;
  /** operating: 운영 중 / expanding: 파트너 모집 중 */
  status: "operating" | "expanding";
  detail: string;
  /**
   * 지도 마커 위치. **도시가 아니라 국가를 대표하는 점**이다 — 사업계획서에
   * 베트남 진출 도시가 특정돼 있지 않으므로 국토 중앙을 쓴다. 없는 정보를
   * 지도에 그리지 않기 위한 선택이다 (CLAUDE.md §7).
   */
  point: GeoPoint;
};

/** 진출 현황. 확정 전이므로 Vietnam은 "Now expanding" 톤을 유지한다. */
export const MARKETS: readonly Market[] = [
  {
    country: "South Korea",
    status: "operating",
    detail: "27 stores",
    // 본사 소재지(서울). 유일하게 실제 좌표를 쓸 수 있는 지점이다.
    point: { lon: 126.98, lat: 37.57 },
  },
  {
    country: "Vietnam",
    status: "expanding",
    detail: "Seeking master partner",
    point: { lon: 106.5, lat: 16 },
  },
];

/** 지도의 출발점. 모든 호가 여기서 뻗어나간다. */
export const HOME_MARKET = MARKETS[0];

type MarketPhoto = {
  src: string;
  alt: string;
  /**
   * 사진과 **함께** 보이는 문장. 스톡 사진에는 그것이 우리 매장이 아님이
   * 여기서 드러나야 한다 — 사진만 띄우고 캡션을 빼면 남의 도시 풍경이 진출
   * 실적으로 읽힌다 (DESIGN.md "스톡 사진 사용 규칙").
   */
  caption: string;
};

/**
 * 지도 마커에 호버·포커스했을 때 뜨는 사진. `MARKETS`의 모든 항목에 있어야
 * 하고, `world-geo.test.ts`가 누락을 검사한다.
 *
 * 한국은 **고객사 실사진**(실제 매장)이고 베트남은 **스톡**(도시 풍경)이다.
 * 이 비대칭이 곧 사실관계다 — 한국에는 매장이 있고 베트남에는 없다.
 */
export const MARKET_PHOTOS: Readonly<Record<string, MarketPhoto>> = {
  "South Korea": {
    src: ASSETS.stores[0],
    alt: "A BYEOKDOL GOPCHANG storefront in Korea",
    caption: "One of 27 storefronts. None has closed.",
  },
  Vietnam: {
    src: STOCK.hoChiMinhCity.src,
    alt: STOCK.hoChiMinhCity.alt,
    caption:
      "Ho Chi Minh City. No store here yet. This is the market we are talking to partners about.",
  },
};

/**
 * Target market 드롭다운의 광역 선택지. `MARKETS`(실제 진출 현황)와 일부러
 * 분리한다 — 이쪽은 "파트너가 어디를 노리는가"를 받는 리드 분류용이고,
 * 여기 있는 지역이 진출 확정을 뜻하지 않는다(CLAUDE.md §7 "Now expanding" 톤).
 *
 * 한국은 넣지 않는다. 본사가 직접 운영하는 본진이라 마스터 프랜차이즈로
 * 넘기는 영역이 아니다 — `MARKETS`에서 status가 "operating"인 것과 같은 이유다.
 */
export const TARGET_REGIONS: readonly string[] = [
  "Southeast Asia",
  "East Asia",
  "South Asia",
  "Middle East & North Africa",
  "Europe",
  "North America",
  "Latin America",
  "Oceania",
  "Sub-Saharan Africa",
];

/**
 * 지도에서 각 광역 권역을 대표하는 점. **진출을 뜻하지 않는다** —
 * `TARGET_REGIONS`와 같은 의미(파트너를 찾고 있는 권역)이고, 지도 범례가
 * "Open for master partners"로 그 의미를 못박는다. 여기 점이 찍힌 것을
 * 매장이 있다는 뜻으로 읽히게 하면 사실과 다른 주장이 된다.
 *
 * `TARGET_REGIONS`의 모든 항목에 점이 있어야 한다 — `company.test.ts`가 검사한다.
 */
export const PARTNER_REGION_POINTS: Readonly<Record<string, GeoPoint>> = {
  "Southeast Asia": { lon: 112, lat: 3 },
  "East Asia": { lon: 121, lat: 28 },
  "South Asia": { lon: 78, lat: 22 },
  "Middle East & North Africa": { lon: 35, lat: 27 },
  Europe: { lon: 10, lat: 50 },
  "North America": { lon: -98, lat: 40 },
  "Latin America": { lon: -58, lat: -12 },
  Oceania: { lon: 140, lat: -27 },
  "Sub-Saharan Africa": { lon: 22, lat: -5 },
};
