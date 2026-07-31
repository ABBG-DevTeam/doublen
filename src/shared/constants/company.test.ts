import { describe, expect, it } from "vitest";
import { KEY_STATS, STORE_COUNT } from "./company";

/**
 * 카운트업은 중간값을 화면에 그대로 보여준다. 그래서 "쌓이는 수량"이 아닌
 * 값에 켜면 잠깐이지만 거짓 정보가 노출된다 — 연도 2021을 0부터 세면
 * "528", "2017" 같은 존재하지 않는 창립연도가 실제로 표시됐다(라이브에
 * 나간 뒤 스크린샷으로 발견).
 *
 * 이건 취향이 아니라 사실관계 문제이고, 새 stat이 추가될 때마다 사람이
 * 다시 판단하게 두면 또 틀린다. 그래서 규칙을 센서로 내린다.
 */
describe("KEY_STATS의 카운트업 대상", () => {
  const countUpStats = KEY_STATS.filter((stat) => stat.countUp);

  it("카운트업 항목은 숫자로 시작하는 값이어야 한다", () => {
    for (const stat of countUpStats) {
      expect(stat.value, `${stat.label}`).toMatch(/^\d/);
    }
  });

  it("연도처럼 보이는 값에는 카운트업을 켜지 않는다", () => {
    for (const stat of countUpStats) {
      const numeric = Number(stat.value.match(/^(\d+)/)?.[1]);
      const looksLikeYear = numeric >= 1900 && numeric <= 2100;
      expect(looksLikeYear, `${stat.label}(${stat.value})`).toBe(false);
    }
  });

  it("0은 셀 것이 없으므로 카운트업을 켜지 않는다", () => {
    for (const stat of countUpStats) {
      const numeric = Number(stat.value.match(/^(\d+)/)?.[1]);
      expect(numeric, `${stat.label}(${stat.value})`).toBeGreaterThan(0);
    }
  });

  // 실제로 라이브에서 틀린 연도를 보여줬던 항목에 대한 회귀 검사
  it("Founded(연도)는 카운트업 대상이 아니다", () => {
    const founded = KEY_STATS.find((stat) => stat.label === "Founded");
    expect(founded?.countUp).toBeFalsy();
  });
});

describe("STORE_COUNT", () => {
  // `StoreTally`가 그리는 칸 수와 검정 밴드가 말하는 수치가 어긋나면 사이트가
  // 서로 다른 매장 수를 주장하게 된다. 숫자를 두 곳에 적지 않게 막는다.
  it("KEY_STATS의 'Stores in operation' 값과 같다", () => {
    const stat = KEY_STATS.find((s) => s.label === "Stores in operation");
    expect(stat?.value).toBe(String(STORE_COUNT));
  });
});
