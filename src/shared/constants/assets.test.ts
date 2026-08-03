import { describe, expect, it } from "vitest";
import { ASSETS, STOCK } from "./assets";

/**
 * 스톡 사진은 라이선스보다 **배치**가 위험하다. 이 사이트는 "27개점 폐업률 0%"를
 * 근거로 파트너를 모집하므로, 남의 매장·음식 사진이 그 근거 자리에 들어가면
 * 실적을 위조하는 셈이 된다. 사람이 매번 판단하게 두면 언젠가 틀린다 —
 * 기계로 검사할 수 있는 부분은 여기서 막는다.
 *
 * (어느 섹션에 놓였는지는 `e2e/stock-imagery.spec.ts`가 본다.)
 */
describe("스톡 사진 출처", () => {
  const entries = Object.entries(STOCK);

  it("등록된 스톡이 있다", () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it("CC0 또는 퍼블릭 도메인만 쓴다", () => {
    // 출처 표기 의무가 있는 라이선스(CC-BY 등)는 크레딧 줄이 필요해 채택하지 않았다
    for (const [key, asset] of entries) {
      expect(asset.license, key).toMatch(/^(CC0|Public Domain)/i);
    }
  });

  it("원본 페이지 URL이 있다", () => {
    // 라이선스를 나중에 다시 확인할 수 없으면 기록이 없는 것과 같다
    for (const [key, asset] of entries) {
      expect(asset.sourceUrl, key).toMatch(/^https:\/\//);
    }
  });

  it("어디에 쓰기로 했는지가 적혀 있다", () => {
    for (const [key, asset] of entries) {
      expect(asset.usage.trim().length, key).toBeGreaterThan(10);
    }
  });

  it("대체 텍스트가 우리 것이라고 주장하지 않는다", () => {
    // "our store" / "our dish"라고 쓰는 순간 남의 사진이 우리 실적이 된다
    for (const [key, asset] of entries) {
      expect(asset.alt.toLowerCase(), key).not.toMatch(
        /\bour\b|byeokdol|double n/,
      );
    }
  });

  it("경로가 /photos/stock/ 아래에 모여 있다", () => {
    // 코드 리뷰에서 경로만 보고 고객사 자산인지 스톡인지 구분되게 한다
    for (const [key, asset] of entries) {
      expect(asset.src, key).toMatch(/^\/photos\/stock\//);
    }
  });

  it("고객사 자산과 섞이지 않는다", () => {
    // `as const` 리터럴 타입 그대로면 includes가 컴파일되지 않는다.
    // (타입 수준에서 이미 겹치지 않는다는 뜻이지만, 상수가 바뀔 때를 대비해
    //  런타임 검사도 남긴다)
    const clientAssets: string[] = [
      ASSETS.signboard,
      ASSETS.dishHero,
      ...ASSETS.dishes,
      ...ASSETS.stores,
    ];
    const stockPaths: string[] = entries.map(([, asset]) => asset.src);
    expect(
      clientAssets.filter((src) => stockPaths.includes(src)),
      "같은 파일이 양쪽에 등록돼 있으면 어느 쪽이 실제 자산인지 알 수 없다",
    ).toEqual([]);
    for (const src of clientAssets) {
      expect(src, "고객사 자산이 스톡 폴더에 있으면 안 된다").not.toMatch(
        /^\/photos\/stock\//,
      );
    }
  });
});
