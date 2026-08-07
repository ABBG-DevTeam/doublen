import { expect, test } from "./fixtures/dismiss-popup";

const PAGES = [
  "/",
  "/about",
  "/brands",
  "/system",
  "/partnership",
  "/contact",
] as const;

/**
 * 검정 밴드에 깔린 사진 텍스처는 그 밴드의 텍스트 대비를 깎는다. 특히
 * `ember`(#d6431b)는 숯불 사진의 밝은 화소와 사실상 같은 색이라 **불투명도를
 * 아무리 낮춰도 대비가 나오지 않는다** — 실측으로 0.10에서 1.76:1이었다
 * (DESIGN.md "텍스처 밴드"의 표).
 *
 * 그래서 규칙은 "적당히 낮춰라"가 아니라 **ember 텍스트가 있는 밴드에는 아예
 * 깔지 않는다**이고, 그 규칙은 눈으로 보면 "좀 흐리네" 정도로만 보여 놓치기
 * 쉽다. 기계로 막는다.
 */
for (const path of PAGES) {
  test(`${path} — 텍스처 밴드에 ember 텍스트가 없다`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);

    const violations = await page.evaluate(() => {
      const found: string[] = [];
      for (const layer of document.querySelectorAll(".texture-fade-right")) {
        const band = layer.closest("section");
        if (!band) continue;
        for (const node of band.querySelectorAll("*")) {
          const color = getComputedStyle(node).color;
          // ember = #d6431b
          if (color === "rgb(214, 67, 27)" && node.textContent?.trim()) {
            found.push(
              `${node.tagName}: ${node.textContent.trim().slice(0, 40)}`,
            );
          }
        }
      }
      return found;
    });

    expect(violations).toEqual([]);
  });
}

test("텍스처는 문서화된 상한 안에서만 쓰인다", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/system");

  const layers = page.locator(".texture-fade-right");
  await expect(layers).toHaveCount(1);

  const layer = await layers.first().evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      opacity: Number(style.opacity),
      // 텍스트 쪽을 비우는 마스크가 빠지면 대비 보장이 통째로 사라진다
      mask: style.maskImage || style.webkitMaskImage,
      ariaHidden: el.getAttribute("aria-hidden"),
    };
  });

  expect(layer.opacity).toBeLessThanOrEqual(0.35);
  expect(layer.mask).toContain("linear-gradient");
  expect(layer.ariaHidden).toBe("true"); // 장식이므로 스크린리더에서 뺀다
});

test("좁은 화면에서는 텍스처를 끈다", async ({ page }) => {
  // 텍스트가 단을 꽉 채워 마스크로 비울 자리가 없다 (DESIGN.md "텍스처 밴드")
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/system");
  await expect(page.locator(".texture-fade-right")).toBeHidden();
});

test("스톡 사진은 캡션과 반드시 함께 뜬다", async ({ page }) => {
  // 사진만 뜨고 캡션이 빠지면 남의 도시 풍경이 진출 실적으로 읽힌다.
  // 팝오버 안으로 들어갔으므로 실제로 열어서 확인한다.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Vietnam" });
  await trigger.click();

  const panelId = await trigger.getAttribute("aria-controls");
  const panel = page.locator(`#${panelId}`);
  await expect(panel).toBeVisible();
  await expect(panel).toContainText("No store here yet");
  await expect(panel.locator("img")).toHaveAttribute("src", /ho-chi-minh-city/);
});
