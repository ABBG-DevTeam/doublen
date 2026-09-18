import { STORE_COUNT } from "@/shared/constants/company";

/**
 * 27개점 집계 그래픽 (DESIGN.md "store-tally").
 *
 * 고객사 사진이 9장뿐이라 `/about` 증거 섹션이 홈·`/system`과 같은 매장 사진을
 * 돌려쓰고 있었다. 사진을 한 자리에서만 쓰기로 하면서(DESIGN.md "자산은 한
 * 자리에서만 쓴다") 이 자리는 사진 대신 그래픽으로 채운다.
 *
 * **폐업 줄에 칸을 그리지 않는 것이 논지다.** 0을 0개의 칸으로 보여주는 편이
 * "0%"라는 글자보다 강하다. 회색 칸으로 채우면 폐업한 매장이 있는 것으로
 * 읽히므로 빈 레일만 남긴다.
 */
export const StoreTally = () => (
  <div
    role="img"
    aria-label={`${STORE_COUNT} stores open, none closed.`}
    className="border-border rounded-xl border p-6 md:p-8"
  >
    <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
      Open
    </p>
    <div className="mt-3 flex items-baseline gap-3">
      <span className="text-display-md">{STORE_COUNT}</span>
      <span className="text-body-sm text-body">stores</span>
    </div>
    <ul
      aria-hidden="true"
      className="motion-tally mt-4 grid grid-cols-9 gap-1.5"
    >
      {Array.from({ length: STORE_COUNT }, (_, i) => (
        <li
          key={i}
          style={{ animationDelay: `${i * 35}ms` }}
          className="bg-primary aspect-square rounded-[3px]"
        />
      ))}
    </ul>

    <p className="text-caption text-muted-foreground tracking-eyebrow mt-8 uppercase">
      Closed
    </p>
    <div className="mt-3 flex items-baseline gap-3">
      <span className="text-display-md">0</span>
      <span className="text-body-sm text-body">stores</span>
    </div>
    {/* 칸이 하나도 없는 레일. 이 빈 줄이 위 27칸과 대비되는 것이 이 그래픽의
        전부다 — 여기에 무언가를 그리면 논지가 사라진다. */}
    <div aria-hidden="true" className="bg-border mt-4 h-[3px] rounded-[3px]" />
  </div>
);
