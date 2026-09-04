/**
 * 세계 지도(도트 그리드)의 투영·기하 단일 소스.
 *
 * **지형 데이터**: `world-dots.generated.ts`가 Natural Earth 110m 육지
 * 폴리곤에서 뽑은 육지 표본을 담는다(생성: `npm run generate:map`).
 * 손으로 그린 개략 해안선보다 정확하고, 생성 결과를 커밋하므로 지오
 * 라이브러리는 브라우저 번들에 들어가지 않는다.
 *
 * **투영**: 정거원통도법(equirectangular). 중앙 경선을 그리니치가 아니라
 * 160°E로 옮겼다 — 서울에서 아메리카로 가는 호가 지도 이음매를 넘어 두
 * 조각으로 끊기는 것을 막기 위한 것이고, 아시아 본사 관점의 확장 지도에서
 * 흔한 선택이다. 이음매(20°W)는 대서양에 떨어져 육지를 자르지 않는다.
 */
import {
  WORLD_DOT_GRID,
  WORLD_DOT_ROWS,
} from "@/shared/constants/world-dots.generated";
import type { GeoPoint } from "@/shared/constants/company";

/**
 * 중앙 경선. 바꾸면 이음매(= CENTER_LON + 180°)가 육지를 가로지를 수 있다.
 * 20°W는 대서양이라 안전하다 — `world-geo.test.ts`가 이 성질을 검사한다.
 */
export const CENTER_LON = 160;

/** 격자 설정은 생성 스크립트가 소유한다. 앱에서 재선언하면 어긋난다. */
export const {
  step: DOT_STEP,
  latMin: LAT_MIN,
  latMax: LAT_MAX,
} = WORLD_DOT_GRID;

/** SVG viewBox는 경도 360 × 위도 범위. 뷰박스 단위 = 1도. */
export const MAP_WIDTH = 360;
export const MAP_HEIGHT = LAT_MAX - LAT_MIN;

/** 경도를 (-180, 180] 범위로 정규화한다. */
const normalizeLon = (lon: number) => {
  const wrapped = ((((lon + 180) % 360) + 360) % 360) - 180;
  return wrapped === -180 ? 180 : wrapped;
};

/** 경위도 → viewBox 좌표. 도트·마커·호가 모두 이 함수를 통과한다. */
export const project = (lon: number, lat: number) => ({
  x: round(normalizeLon(lon - CENTER_LON) + 180),
  y: round(LAT_MAX - lat),
});

/** SVG 좌표는 소수 첫째 자리까지면 충분하다 — 문서 크기를 절반으로 줄인다. */
function round(value: number) {
  return Math.round(value * 10) / 10;
}

export type Dot = { readonly x: number; readonly y: number };

/**
 * 압축된 육지 행(`"위도|경도 경도 …"`)을 풀어 투영한다. 모듈 로드 시 한 번
 * 계산되고, 정적 페이지이므로 빌드 타임에 끝난다.
 */
export const LAND_DOTS: readonly Dot[] = WORLD_DOT_ROWS.flatMap((row) => {
  const [latText, lonText] = row.split("|");
  const lat = Number(latText);
  return lonText.split(" ").map((lon) => project(Number(lon), lat));
});

/**
 * 두 지점을 잇는 2차 베지어 호. 제어점을 코드(chord) 중점에서 수직으로 밀어
 * 곡선을 만들고, 오프셋을 거리에 비례시켜 짧은 호와 긴 호가 같은 밀도로
 * 보이게 한다.
 */
export const arcPath = (
  from: GeoPoint,
  to: GeoPoint,
  /** 곡률. 코드 길이에 곱해 제어점 오프셋이 된다. */
  curvature = 0.2,
) => {
  const a = project(from.lon, from.lat);
  const b = project(to.lon, to.lat);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0) return `M${a.x} ${a.y}`;

  // 코드의 수직 법선 두 후보 중 화면 위쪽(-y)을 향하는 쪽을 고른다 —
  // 좌우 어디로 뻗는 호든 위로 볼록해야 한 다발처럼 읽힌다.
  const sign = dx > 0 ? 1 : -1;
  const nx = (dy / distance) * sign;
  const ny = (-dx / distance) * sign;
  const bulge = distance * curvature;

  const cx = round((a.x + b.x) / 2 + nx * bulge);
  const cy = round((a.y + b.y) / 2 + ny * bulge);
  return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
};
