/**
 * 세계 지도 도트 격자 생성기 — `npm run generate:map`
 *
 * Natural Earth 110m 육지 폴리곤(world-atlas 패키지, 퍼블릭 도메인)을 경위도
 * 격자로 훑어 "육지인 표본"만 뽑아 `src/shared/constants/world-dots.generated.ts`에
 * 쓴다.
 *
 * **런타임 의존성이 아니다.** d3-geo/topojson-client/world-atlas는
 * devDependencies이고 이 스크립트에서만 쓰인다. 생성 결과를 커밋하므로 앱
 * 빌드와 브라우저 번들에는 지오 라이브러리가 한 줄도 들어가지 않는다.
 * 지형을 손으로 그리는 것보다 실측 데이터가 훨씬 정확하고, 정확도는 기업
 * 사이트의 신뢰 문제라 의존성을 감수할 값이 있었다 (CLAUDE.md §4 — 의존성
 * 추가는 승인 사항이며 승인받았다).
 *
 * 격자 설정의 단일 소스는 이 파일이다. 여기 값을 고치고 스크립트를 다시
 * 돌려야 하며, 생성 파일에 설정이 함께 기록돼 앱 쪽에서 재선언하지 않는다.
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const topology = require("world-atlas/land-110m.json");
const land = feature(topology, topology.objects.land);

/** 격자 간격(도). 줄이면 점이 촘촘해지고 파일이 커진다. */
const STEP = 3;
/**
 * 위도 범위. 남극 대륙과 고위도 빙권은 담지 않는다 — 파트너 시장이 없고
 * 지도 세로폭만 늘려 가로로 긴 밴드 레이아웃을 망친다.
 */
const LAT_MIN = -56;
const LAT_MAX = 78;

const SOURCE = "world-atlas land-110m (Natural Earth, public domain)";
const OUT_PATH = new URL(
  "../src/shared/constants/world-dots.generated.ts",
  import.meta.url,
);

/** 부동소수 누적 오차 없이 격자 값을 만든다. */
const gridValues = (start, end, step) => {
  const values = [];
  for (let i = 0; start + i * step <= end + 1e-9; i += 1) {
    values.push(Number((start + i * step).toFixed(6)));
  }
  return values;
};

const latitudes = gridValues(LAT_MIN, LAT_MAX, STEP);
const longitudes = gridValues(-180 + STEP / 2, 180 - STEP / 2, STEP);

let sampleCount = 0;
const rows = [];
for (const lat of latitudes) {
  const lons = longitudes.filter((lon) => geoContains(land, [lon, lat]));
  sampleCount += lons.length;
  if (lons.length > 0) rows.push(`${lat}|${lons.join(" ")}`);
}

const file = `/**
 * 자동 생성 파일 — 직접 고치지 않는다. \`npm run generate:map\`으로 다시 만든다.
 *
 * 출처: ${SOURCE}
 * 생성 스크립트: scripts/generate-world-dots.mjs
 *
 * 배열 리터럴로 두면 ${sampleCount.toLocaleString("en-US")}줄이 되어 diff를 읽을 수 없으므로
 * 위도 행별로 압축했다. 각 항목은 \`"위도|경도 경도 …"\` 꼴이고
 * \`world-geo.ts\`가 풀어서 투영한다.
 */

export const WORLD_DOT_GRID = {
  step: ${STEP},
  latMin: ${LAT_MIN},
  latMax: ${LAT_MAX},
  sampleCount: ${sampleCount},
  source: "${SOURCE}",
} as const;

export const WORLD_DOT_ROWS: readonly string[] = [
${rows.map((row) => `  "${row}",`).join("\n")}
];
`;

writeFileSync(OUT_PATH, file, "utf8");
console.log(
  `world-dots.generated.ts — ${sampleCount} land samples across ${rows.length} rows (step ${STEP}°)`,
);
