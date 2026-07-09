import { describe, expect, it } from "vitest";
import {
  arcPath,
  CENTER_LON,
  LAND_DOTS,
  LAT_MAX,
  LAT_MIN,
  MAP_HEIGHT,
  MAP_WIDTH,
  project,
} from "./world-geo";
import { WORLD_DOT_GRID } from "./world-dots.generated";
import {
  HOME_MARKET,
  MARKET_PHOTOS,
  MARKETS,
  PARTNER_REGION_POINTS,
  TARGET_REGIONS,
} from "./company";

/** 어떤 지점 근처에 육지 도트가 있는지. 격자 간격 기준으로 판정한다. */
const hasDotNear = (
  lon: number,
  lat: number,
  // 생성 설정은 `as const`라 step이 리터럴 타입이다. 배수를 넘길 수 있게 넓힌다.
  radius: number = WORLD_DOT_GRID.step,
) => {
  const { x, y } = project(lon, lat);
  return LAND_DOTS.some((dot) => Math.hypot(dot.x - x, dot.y - y) <= radius);
};

/**
 * 이 테스트가 잡으려는 것은 "잘 생성됐는가"가 아니라 **틀린 지도가 나가는
 * 것**이다. 도트 개수만 세는 검사는 대륙이 통째로 어긋나도 통과한다.
 */
describe("육지 도트 격자", () => {
  it("생성 파일이 기록한 표본 수와 일치한다", () => {
    // 생성 스크립트를 다시 돌리지 않고 world-geo의 파싱을 고치면 여기서 깨진다
    expect(LAND_DOTS.length).toBe(WORLD_DOT_GRID.sampleCount);
  });

  it("모든 도트가 뷰박스 안에 있다", () => {
    for (const dot of LAND_DOTS) {
      expect(dot.x).toBeGreaterThanOrEqual(0);
      expect(dot.x).toBeLessThanOrEqual(MAP_WIDTH);
      expect(dot.y).toBeGreaterThanOrEqual(0);
      expect(dot.y).toBeLessThanOrEqual(MAP_HEIGHT);
    }
  });

  // 대륙이 뒤집히거나 경도가 밀리면 이 도시들이 바다에 놓인다
  it.each([
    ["서울", 126.98, 37.57],
    ["하노이", 105.85, 21.03],
    ["베를린", 13.4, 52.5],
    ["시카고", -87.6, 41.9],
    ["나이로비", 36.8, -1.3],
    ["시드니", 151.2, -33.9],
    ["상파울루", -46.6, -23.5],
    ["리야드", 46.7, 24.7],
  ])("%s는 육지에 놓인다", (_name, lon, lat) => {
    expect(hasDotNear(lon, lat)).toBe(true);
  });

  // 통과만 확인하는 테스트는 회귀를 못 잡는다 — 바다도 함께 검사한다
  it.each([
    ["북태평양", -150, 30],
    ["남태평양", -130, -30],
    ["남대서양", -20, -30],
    ["인도양", 75, -30],
  ])("%s에는 육지가 없다", (_name, lon, lat) => {
    expect(hasDotNear(lon, lat, WORLD_DOT_GRID.step * 1.5)).toBe(false);
  });

  it("담지 않기로 한 위도대(남극권)에는 도트가 없다", () => {
    const latitudes = LAND_DOTS.map((dot) => LAT_MAX - dot.y);
    expect(Math.min(...latitudes)).toBeGreaterThanOrEqual(LAT_MIN);
    expect(Math.max(...latitudes)).toBeLessThanOrEqual(LAT_MAX);
  });
});

/**
 * 투영 이음매(중앙 경선 + 180°)가 육지를 지나면 대륙이 지도 양쪽 끝으로
 * 쪼개진다. CENTER_LON을 손대면 여기서 걸려야 한다.
 */
describe("투영", () => {
  it("이음매가 대서양(바다)에 떨어진다", () => {
    const seam = CENTER_LON + 180 - 360;
    expect(hasDotNear(seam, 0, WORLD_DOT_GRID.step * 1.5)).toBe(false);
    expect(hasDotNear(seam, 30, WORLD_DOT_GRID.step * 1.5)).toBe(false);
    expect(hasDotNear(seam, -30, WORLD_DOT_GRID.step * 1.5)).toBe(false);
  });

  it("서울이 지도 가로 중앙부에 놓인다", () => {
    // 확장 서사의 출발점이므로 화면 밖이나 가장자리에 있으면 안 된다
    const { x } = project(HOME_MARKET.point.lon, HOME_MARKET.point.lat);
    expect(x).toBeGreaterThan(MAP_WIDTH * 0.25);
    expect(x).toBeLessThan(MAP_WIDTH * 0.75);
  });
});

/**
 * 호는 항상 위로 볼록해야 한 다발처럼 읽힌다. 법선 부호를 잘못 고르면
 * 서쪽으로 뻗는 호만 아래로 처지는데, 눈으로는 "왠지 이상하다" 수준으로만
 * 보여서 놓치기 쉽다.
 */
describe("호(arc)", () => {
  const controlPointY = (path: string) =>
    Number(path.split("Q")[1].trim().split(" ")[1]);
  const endpointY = (path: string) => [
    Number(path.slice(1).split(" ")[1]),
    Number(path.split("Q")[1].trim().split(" ")[3]),
  ];

  it.each([
    ["동쪽(북미)", PARTNER_REGION_POINTS["North America"]],
    ["서쪽(유럽)", PARTNER_REGION_POINTS.Europe],
    ["남쪽(오세아니아)", PARTNER_REGION_POINTS.Oceania],
    ["가까운 곳(동아시아)", PARTNER_REGION_POINTS["East Asia"]],
  ])("%s로 가는 호는 위로 볼록하다", (_name, target) => {
    const path = arcPath(HOME_MARKET.point, target);
    const [y1, y2] = endpointY(path);
    // SVG는 y가 아래로 증가하므로 "위로 볼록" = 제어점 y가 중점보다 작다
    expect(controlPointY(path)).toBeLessThan((y1 + y2) / 2);
  });

  it("같은 지점끼리는 선을 그리지 않는다", () => {
    const path = arcPath(HOME_MARKET.point, HOME_MARKET.point);
    expect(path).not.toContain("Q");
  });
});

/**
 * 지도에 찍히는 점은 전부 "무엇을 주장하는가"가 정해져 있어야 한다.
 * 권역 하나가 좌표 없이 추가되면 런타임에 undefined가 투영돼 NaN 좌표가 된다.
 */
describe("지도 마커 데이터", () => {
  it("모든 파트너 모집 권역에 좌표가 있다", () => {
    for (const region of TARGET_REGIONS) {
      expect(PARTNER_REGION_POINTS[region], region).toBeDefined();
    }
  });

  it("좌표만 있고 폼 선택지에 없는 권역은 없다", () => {
    // 지도에만 있는 권역은 문의 폼에서 고를 수 없어 리드가 유실된다
    expect(Object.keys(PARTNER_REGION_POINTS).sort()).toEqual(
      [...TARGET_REGIONS].sort(),
    );
  });

  it("권역 대표점은 바다가 아니라 육지에 놓인다", () => {
    for (const [region, point] of Object.entries(PARTNER_REGION_POINTS)) {
      expect(
        hasDotNear(point.lon, point.lat, WORLD_DOT_GRID.step * 2),
        region,
      ).toBe(true);
    }
  });

  it("진출 시장 좌표는 유효한 경위도다", () => {
    for (const market of MARKETS) {
      expect(Math.abs(market.point.lon), market.country).toBeLessThanOrEqual(
        180,
      );
      expect(market.point.lat, market.country).toBeGreaterThan(LAT_MIN);
      expect(market.point.lat, market.country).toBeLessThan(LAT_MAX);
    }
  });

  it("모든 시장에 마커 사진과 캡션이 있다", () => {
    // 빠지면 팝오버가 undefined를 렌더해 런타임에 깨진다
    for (const market of MARKETS) {
      const photo = MARKET_PHOTOS[market.country];
      expect(photo, market.country).toBeDefined();
      expect(photo.src, market.country).toMatch(/^\/photos\//);
      expect(photo.alt.length, market.country).toBeGreaterThan(0);
      expect(photo.caption.length, market.country).toBeGreaterThan(0);
    }
  });

  it("운영 중이 아닌 시장의 사진에는 매장이 없다는 것이 캡션에 있다", () => {
    // 스톡 도시 사진이 진출 실적으로 읽히지 않게 하는 유일한 장치다
    for (const market of MARKETS.filter((m) => m.status !== "operating")) {
      expect(
        MARKET_PHOTOS[market.country].caption.toLowerCase(),
        market.country,
      ).toContain("no store");
    }
  });

  it("지도의 출발점은 실제로 운영 중인 시장이다", () => {
    // 모집 중인 시장이 출발점이 되면 "여기서 뻗어나간다"가 거짓이 된다
    expect(HOME_MARKET.status).toBe("operating");
  });
});
