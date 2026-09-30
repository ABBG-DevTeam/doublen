import { expect, test } from "./fixtures/dismiss-popup";

/**
 * 지도는 **홈에만** 있다. `/partnership`에도 있었는데 범례까지 통째로 겹쳐서
 * 뺐다 (DESIGN.md "주장은 한 페이지가 소유한다"). 지도를 다른 페이지에도
 * 두게 되면 여기에 경로를 추가한다.
 */
const PAGES_WITH_MAP = ["/"] as const;

/**
 * 확장 지도의 호(arc)는 `pathLength="1"` + `stroke-dasharray: 1`로 "선 하나가
 * 경로 전체를 덮는" 상태를 만들고, `stroke-dashoffset`을 1 → 0으로 굴려
 * 그려진다.
 *
 * 여기에 `vector-effect: non-scaling-stroke`를 얹으면 브라우저가 dash 길이를
 * **화면 px**로 계산하면서 pathLength 정규화와 어긋나, 한 줄이어야 할 선이
 * `실선-공백-실선`으로 쪼개진다. 실제로 서울→베트남 호가 중간에 끊긴 채
 * 배포 직전까지 갔고, **lint·typecheck·build·기존 테스트가 전부 통과했다**
 * (브라우저에서 눈으로 보고서야 발견). 그래서 센서로 내린다.
 */
for (const path of PAGES_WITH_MAP) {
  test(`${path} — 지도 호가 끊기지 않고 끝까지 그려진다`, async ({ page }) => {
    await page.goto(path);

    const section = page.locator("section", { has: page.locator(".map-arc") });
    await section.scrollIntoViewIfNeeded();
    // 마지막 호의 지연(스태거) + 그리는 시간(1.4s)보다 넉넉히 기다린다
    await page.waitForTimeout(3000);

    const arcs = await page.locator(".map-arc").evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return {
          d: node.getAttribute("d"),
          pathLength: node.getAttribute("pathLength"),
          dasharray: style.strokeDasharray,
          dashoffset: style.strokeDashoffset,
          vectorEffect: style.vectorEffect,
        };
      }),
    );

    expect(arcs.length).toBeGreaterThan(0);
    for (const arc of arcs) {
      // 끝까지 그려졌는가
      expect(arc.dashoffset, `dashoffset (${arc.d})`).toBe("0px");
      // dash 한 칸이 경로 전체(pathLength=1)를 덮는가 — 점선이 되면 안 된다
      expect(arc.pathLength, `pathLength (${arc.d})`).toBe("1");
      expect(arc.dasharray, `dasharray (${arc.d})`).toBe("1px");
      // 실제로 선을 쪼갰던 원인. 이 조합은 pathLength 정규화와 함께 쓸 수 없다
      expect(arc.vectorEffect, `vector-effect (${arc.d})`).not.toBe(
        "non-scaling-stroke",
      );
    }
  });
}

/**
 * 지도가 주장하는 범위를 글로 못박는 것이 범례다. 범례가 사라지면 회색 점이
 * "진출한 나라"로 읽힐 수 있고, 그건 사실과 다른 주장이 된다 (CLAUDE.md §7).
 */
test("지도 범례가 운영·확장·모집을 구분해 보여준다", async ({ page }) => {
  await page.goto("/");
  const caption = page.locator("figcaption").filter({ hasText: "Operating" });
  await expect(caption).toContainText("Operating");
  await expect(caption).toContainText("Now expanding");
  await expect(caption).toContainText("open for master partners");
});

/**
 * 지도 자체는 `aria-hidden`이다 — 같은 정보를 범례와 시장 카드가 텍스트로
 * 담고 있고, 스크린리더에 좌표 그래픽을 읽히는 것보다 그편이 정확하다.
 * 대신 텍스트가 실제로 있어야 이 선택이 정당해진다 (CLAUDE.md §24).
 */
test("지도를 못 보는 사용자도 진출 현황을 텍스트로 읽을 수 있다", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("section", { has: page.locator(".map-arc") });
  await expect(section.getByText("South Korea").first()).toBeVisible();
  await expect(section.getByText("Vietnam").first()).toBeVisible();
  await expect(section.locator("svg")).toHaveAttribute("aria-hidden", "true");
});

/**
 * 마커 팝오버. **호버 전용으로 만들면 키보드에도 터치에도 없는 기능이 된다** —
 * 그래서 버튼으로 만들어 클릭·엔터로도 열리고 Esc로 닫히게 했다
 * (WCAG 2.2 §1.4.13). 그 계약이 깨져도 화면은 멀쩡해 보인다.
 */
test.describe("지도 마커 팝오버", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test("두 시장 모두 마커에서 사진을 연다", async ({ page }) => {
    await page.goto("/");

    for (const [name, pattern] of [
      ["South Korea", /store-01/],
      ["Vietnam", /ho-chi-minh-city/],
    ] as const) {
      const trigger = page.getByRole("button", { name });
      await expect(trigger).toHaveAttribute("aria-expanded", "false");

      await trigger.hover();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");

      const panel = page.locator(
        `#${await trigger.getAttribute("aria-controls")}`,
      );
      await expect(panel).toBeVisible();
      await expect(panel.locator("img")).toHaveAttribute("src", pattern);

      // 마우스를 치우면 닫힌다 (다른 곳으로 이동)
      await page.locator("h2#markets-heading").hover();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("호버로 열린 팝오버를 클릭이 닫아버리지 않는다", async ({ page }) => {
    // 클릭을 토글로 두면 마우스 사용자는 "누르니까 사라지는" 동작을 만난다.
    // Playwright의 click()이 hover → click 순서라 이 충돌을 그대로 재현한다.
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Vietnam" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  test("바깥을 누르면 닫힌다", async ({ page }) => {
    // 터치에는 마우스 이탈이 없어 이 경로가 유일한 닫기 수단이다
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Vietnam" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.locator("h2#markets-heading").click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("키보드만으로 열고 Esc로 닫는다", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "South Korea" });

    await trigger.focus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    // 닫은 뒤 포커스가 허공에 남으면 그다음 탭 순서를 잃는다
    await expect(trigger).toBeFocused();
  });

  test("한국은 실사진, 베트남은 스톡이다", async ({ page }) => {
    // 이 비대칭이 곧 사실관계다 — 한국에는 매장이 있고 베트남에는 없다
    await page.goto("/");
    const korea = page.getByRole("button", { name: "South Korea" });
    await korea.click();
    const koreaPanel = page.locator(
      `#${await korea.getAttribute("aria-controls")}`,
    );
    await expect(koreaPanel.locator("img")).toHaveAttribute(
      "src",
      /photos%2Fstore|photos\/store/,
    );
    await expect(koreaPanel.locator("img")).not.toHaveAttribute("src", /stock/);
  });
});
