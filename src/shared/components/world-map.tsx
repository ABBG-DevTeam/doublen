import {
  HOME_MARKET,
  MARKET_PHOTOS,
  MARKETS,
  PARTNER_REGION_POINTS,
  TARGET_REGIONS,
} from "@/shared/constants/company";
import { MapMarkerPopover } from "@/shared/components/map-marker-popover";
import {
  arcPath,
  LAND_DOTS,
  MAP_HEIGHT,
  MAP_WIDTH,
  project,
} from "@/shared/constants/world-geo";

/*
 * 뷰박스 단위 기하값. 1단위 = 경위도 1도이며, 디자인 토큰 공간(px/rem)과
 * 다른 좌표계라 토큰화 대상이 아니다 (DESIGN.md "지도" 참고).
 */
const DOT_RADIUS = 0.75;
/*
 * 선 굵기도 뷰박스 단위로 둔다. `vector-effect: non-scaling-stroke`(화면 px
 * 고정)를 쓰면 `pathLength="1"` 정규화와 충돌해 dash 패턴이 깨진다 —
 * ember 호가 중간에 끊겨 보이던 원인이었다. 굵기가 지도와 함께 축소되는
 * 편을 택한다.
 */
const REGION_ARC_WIDTH = 1;
const MARKET_ARC_WIDTH = 1.6;
const MARKET_NODE_STROKE = 0.8;
const REGION_NODE_RADIUS = 1.4;
const MARKET_NODE_RADIUS = 1.9;
const HOME_NODE_RADIUS = 2.4;
const HOME_HALO_RADII = [7.6, 4.6] as const;

/** 스크롤 리빌과 같은 규율 — 선이 그려지는 순서만 어긋나게 한다. */
const arcDelay = (index: number) =>
  ({
    "--arc-delay": `calc(var(--motion-stagger) * ${index})`,
  }) as React.CSSProperties;

/** 지도 위 라벨을 퍼센트 좌표로 얹는다 — SVG 안의 텍스트는 화면 폭에 따라
 *  같이 축소돼 모바일에서 읽을 수 없게 되므로, 타이포 토큰을 쓰는 HTML로 둔다. */
const labelPosition = (lon: number, lat: number) => {
  const { x, y } = project(lon, lat);
  return {
    left: `${(x / MAP_WIDTH) * 100}%`,
    top: `${(y / MAP_HEIGHT) * 100}%`,
  };
};

const expandingMarkets = MARKETS.filter((m) => m.status === "expanding");

/**
 * 확장 지도. 검정 밴드(`bg-primary`) 안에서 쓰는 것을 전제로 색을 잡았다.
 *
 * **이 지도가 주장하는 것과 하지 않는 것**: ember 채운 점은 실제 운영
 * (서울 본사·27개점), ember 테두리 점은 파트너 논의 단계(베트남), 흰 테두리
 * 점은 **마스터 파트너를 찾는 권역일 뿐 진출이 아니다.** 범례가 그 구분을
 * 글로 못박는다 — 점을 진출로 읽히게 하면 사실과 다른 주장이 된다
 * (CLAUDE.md §7 "Now expanding" 톤).
 *
 * SVG는 `aria-hidden`이다. 지도가 전달하는 정보(어디가 운영이고 어디가
 * 모집인지)는 범례와 바로 아래 시장 카드가 텍스트로 모두 담고 있어서,
 * 스크린리더에 좌표 그래픽을 읽히는 것보다 그편이 정확하다 (CLAUDE.md §24).
 */
export function WorldMap() {
  const home = HOME_MARKET.point;

  return (
    <figure className="mt-10">
      <div className="relative">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          {/* 육지 도트 격자 */}
          <g className="fill-white/20">
            {LAND_DOTS.map((dot) => (
              <circle
                key={`${dot.x}:${dot.y}`}
                cx={dot.x}
                cy={dot.y}
                r={DOT_RADIUS}
              />
            ))}
          </g>

          {/* 파트너 모집 권역 — 얇은 흰 선. 진출이 아니라 열려 있음의 표시다 */}
          <g
            className="stroke-white/25"
            fill="none"
            strokeWidth={REGION_ARC_WIDTH}
          >
            {TARGET_REGIONS.map((region, i) => (
              <path
                key={region}
                className="map-arc"
                style={arcDelay(i)}
                pathLength={1}
                d={arcPath(home, PARTNER_REGION_POINTS[region])}
              />
            ))}
          </g>
          <g className="fill-white/35">
            {TARGET_REGIONS.map((region) => {
              const { x, y } = project(
                PARTNER_REGION_POINTS[region].lon,
                PARTNER_REGION_POINTS[region].lat,
              );
              return (
                <circle key={region} cx={x} cy={y} r={REGION_NODE_RADIUS} />
              );
            })}
          </g>

          {/* 확장 중인 시장 — ember 선. 지도에서 유일하게 강조되는 경로다 */}
          {expandingMarkets.map((market, i) => (
            <path
              key={market.country}
              className="map-arc stroke-ember"
              style={arcDelay(TARGET_REGIONS.length + i)}
              fill="none"
              strokeWidth={MARKET_ARC_WIDTH}
              pathLength={1}
              d={arcPath(home, market.point)}
            />
          ))}
          {expandingMarkets.map((market) => {
            const { x, y } = project(market.point.lon, market.point.lat);
            return (
              <circle
                key={market.country}
                cx={x}
                cy={y}
                r={MARKET_NODE_RADIUS}
                className="fill-primary stroke-ember"
                strokeWidth={MARKET_NODE_STROKE}
              />
            );
          })}

          {/* 본사 — 모든 호의 출발점. 동심 헤일로로 시선을 잡는다 */}
          {HOME_HALO_RADII.map((radius, i) => (
            <circle
              key={radius}
              cx={project(home.lon, home.lat).x}
              cy={project(home.lon, home.lat).y}
              r={radius}
              className={i === 0 ? "fill-ember/10" : "fill-ember/25"}
            />
          ))}
          <circle
            cx={project(home.lon, home.lat).x}
            cy={project(home.lon, home.lat).y}
            r={HOME_NODE_RADIUS}
            className="fill-ember"
          />
        </svg>

        {/* 마커 라벨 — 호버·포커스·클릭하면 그 자리의 사진이 뜬다.
            좁은 화면에서는 라벨끼리 겹치고 팝오버가 지도를 덮어 숨기며,
            같은 정보는 아래 시장 카드가 텍스트로 담는다 */}
        {MARKETS.map((market) => (
          <MapMarkerPopover
            key={market.country}
            label={market.country}
            {...labelPosition(market.point.lon, market.point.lat)}
            align={market.status === "operating" ? "right" : "left"}
            tone={market.status === "operating" ? "on-dark" : "ember"}
            photo={MARKET_PHOTOS[market.country]}
          />
        ))}
      </div>

      <figcaption className="border-border mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
        <LegendItem tone="home">
          Operating: {HOME_MARKET.detail}, headquartered in Seoul
        </LegendItem>
        <LegendItem tone="expanding">
          Now expanding: partner discussions under way
        </LegendItem>
        <LegendItem tone="open">
          {TARGET_REGIONS.length} regions open for master partners
        </LegendItem>
      </figcaption>
    </figure>
  );
}

/** 범례 한 줄. 색만으로 구분하지 않도록 점 모양(채움/테두리)도 함께 다르다 */
function LegendItem({
  tone,
  children,
}: {
  tone: "home" | "expanding" | "open";
  children: React.ReactNode;
}) {
  const swatch = {
    home: "bg-ember",
    expanding: "border-ember border-2 bg-transparent",
    open: "border border-white/40 bg-transparent",
  }[tone];

  return (
    <p className="text-body-sm flex items-center gap-2.5 text-white/70">
      <span
        aria-hidden="true"
        className={`rounded-pill size-2.5 shrink-0 ${swatch}`}
      />
      {children}
    </p>
  );
}
