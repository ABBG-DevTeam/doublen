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
 * 리빌 애니메이션의 실패 모드는 "안 예쁘다"가 아니라 **콘텐츠가 영영 안 보인다**
 * 이다. 초기 상태가 opacity:0이므로 관찰이 한 번이라도 어긋나면 그 블록은
 * 사용자에게 존재하지 않는 것과 같다. 그래서 예쁨이 아니라 노출을 검사한다.
 */
for (const path of PAGES) {
  test(`${path} — 끝까지 스크롤하면 숨겨진 블록이 남지 않는다`, async ({
    page,
  }) => {
    await page.goto(path);

    // 사람처럼 단계적으로 내려간다 (한 번에 점프하면 실제 사용과 다르다)
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= height; y += 400) {
      await page.evaluate((to) => window.scrollTo(0, to), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);

    const hidden = await page
      .locator(".reveal")
      .evaluateAll((nodes) =>
        nodes
          .filter((n) => Number(getComputedStyle(n).opacity) < 0.99)
          .map((n) => n.textContent?.slice(0, 40)),
      );
    expect(hidden, `숨겨진 채 남은 블록: ${JSON.stringify(hidden)}`).toEqual(
      [],
    );
  });
}

test("앵커처럼 중간부터 진입해도 지나친 블록이 보인다", async ({ page }) => {
  await page.goto("/about");
  // 한 프레임에 건너뛰는 상황 — 교차 이벤트가 오지 않는 경로다.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(900);

  const stuck = await page
    .locator(".reveal")
    .evaluateAll(
      (nodes) =>
        nodes.filter(
          (n) =>
            n.getBoundingClientRect().top < 0 &&
            Number(getComputedStyle(n).opacity) < 0.99,
        ).length,
    );
  expect(stuck).toBe(0);
});

test("모션을 줄이도록 설정하면 애니메이션 없이 바로 보인다", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");

  // 스크롤하지 않은 상태에서도 아래쪽 블록이 이미 보여야 한다.
  const opacities = await page
    .locator(".reveal")
    .evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).opacity));
  expect(opacities.every((o) => Number(o) === 1)).toBe(true);

  await context.close();
});

/**
 * 카운트업은 중간값을 그대로 화면에 그린다. 연도(2021)를 0부터 세면
 * "528", "2017" 같은 **존재하지 않는 창립연도**가 잠깐 노출된다 — 실제로
 * 라이브에 그 상태로 나갔다. lint/typecheck/build/단위테스트가 전부
 * 통과하는 부류라, 중간 프레임을 직접 기록해서 검사한다.
 */
test("카운트업 중에도 연도는 한 번도 틀린 값을 보여주지 않는다", async ({
  page,
}) => {
  // StatBand는 홈에만 있다. `/about`에도 있었는데 같은 수치를 `StoreTally`가
  // 말하고 있어 뺐다 (DESIGN.md "주장은 한 페이지가 소유한다").
  await page.goto("/");

  // 스크롤 전에 관찰을 걸어야 중간 프레임을 놓치지 않는다.
  await page.evaluate(() => {
    const section = document.querySelector('[aria-labelledby="stats-heading"]');
    const log: Record<string, string[]> = {};
    (window as unknown as { __statLog: typeof log }).__statLog = log;

    section?.querySelectorAll("dl > div").forEach((block) => {
      const label = block.querySelector("dt")?.textContent?.trim() ?? "?";
      const dd = block.querySelector("dd");
      if (!dd) return;
      log[label] = [dd.textContent?.trim() ?? ""];
      new MutationObserver(() => {
        log[label].push(dd.textContent?.trim() ?? "");
      }).observe(dd, { childList: true, subtree: true, characterData: true });
    });
  });

  await page.evaluate(() =>
    document
      .querySelector('[aria-labelledby="stats-heading"]')
      ?.scrollIntoView({ block: "center" }),
  );
  await page.waitForTimeout(2000);

  const log = await page.evaluate(
    () =>
      (window as unknown as { __statLog: Record<string, string[]> }).__statLog,
  );

  // 연도는 애니메이션 대상이 아니므로 처음부터 끝까지 2021이어야 한다.
  const founded = log["Founded"] ?? [];
  expect(
    founded.filter((v) => v !== "2021"),
    `Founded가 거쳐간 값: ${JSON.stringify(founded)}`,
  ).toEqual([]);

  // 폐업률 0%도 같은 이유로 고정이다.
  const closure = log["Closure rate"] ?? [];
  expect(
    closure.filter((v) => v !== "0%"),
    `Closure rate가 거쳐간 값: ${JSON.stringify(closure)}`,
  ).toEqual([]);

  // 반대로 "쌓이는 수량"은 실제로 세어 올라가야 한다 (기능이 죽지 않았는지).
  const stores = log["Stores in operation"] ?? [];
  expect(stores.at(-1)).toBe("27");
  expect(
    new Set(stores).size,
    `Stores가 거쳐간 값: ${JSON.stringify(stores)}`,
  ).toBeGreaterThan(1);
});

test("히어로는 스크롤 없이 노출된다", async ({ page }) => {
  await page.goto("/partnership");
  const hero = page.locator(".reveal").first();
  await expect(hero).toHaveAttribute("data-revealed", "true");
  // 핵심 전환 경로인 문의 카드가 첫 화면에서 보여야 한다.
  await expect(page.getByLabel("Target market")).toBeVisible();
});

// 새 마스크가 제목 공백·모바일 폭·접근 가능한 이름을 훼손하지 않아야 한다.
test("모바일 제목은 원문 공백과 화면 폭을 유지한다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [...PAGES, "/news", "/faq"]) {
    await page.goto(path);
    const heading = page.locator("h1");
    const label = await heading.getAttribute("aria-label");
    await expect(heading).toHaveAccessibleName(label!);
    expect((await heading.innerText()).replace(/\s+/g, " ").trim()).toBe(label);
    const layout = await page.evaluate(() => {
      const words = [...document.querySelectorAll(".motion-word")];
      const boxes = words.map((word) => word.getBoundingClientRect());
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        gaps: boxes
          .slice(1)
          .flatMap((box, i) =>
            Math.abs(box.top - boxes[i].top) < 1
              ? [box.left - boxes[i].right]
              : [],
          ),
      };
    });
    expect(layout.overflow, path).toBe(false);
    expect(
      layout.gaps.every((gap) => gap > 0),
      path,
    ).toBe(true);
  }
});

test("모션 감소 설정은 사진 마스크와 장식 애니메이션도 해제한다", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of PAGES) {
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect
      .poll(() =>
        page.locator(".reveal").evaluateAll((nodes) =>
          nodes.every((node) => {
            const style = getComputedStyle(node);
            return (
              style.opacity === "1" &&
              style.clipPath === "none" &&
              style.transform === "none"
            );
          }),
        ),
      )
      .toBe(true);
    const moving = await page
      .locator("main")
      .evaluate(
        (main) =>
          main
            .getAnimations({ subtree: true })
            .filter((animation) => animation.playState === "running").length,
      );
    expect(moving, path).toBe(0);
  }
});

test("JavaScript가 꺼져도 사진 마스크와 제목을 읽을 수 있다", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const path of ["/", "/brands", "/about"]) {
      await page.goto(path);
      const visible = await page.locator(".reveal").evaluateAll((nodes) =>
        nodes.every((node) => {
          const style = getComputedStyle(node);
          return (
            style.opacity === "1" &&
            style.clipPath === "none" &&
            style.transform === "none"
          );
        }),
      );
      expect(visible, path).toBe(true);
      await expect(page.locator("h1")).toBeVisible();
    }
  } finally {
    await context.close();
  }
});

test("첫 화면의 사진 셔터는 스크롤 없이 열린다", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  for (const path of ["/", "/brands"]) {
    await page.goto(path);
    const photos = page.locator('[data-motion="shutter"]');
    await expect
      .poll(() =>
        photos.evaluateAll((nodes) =>
          nodes.every((node) => {
            const style = getComputedStyle(node);
            return (
              node.getAttribute("data-revealed") === "true" &&
              style.opacity === "1" &&
              style.clipPath.startsWith("inset(0px")
            );
          }),
        ),
      )
      .toBe(true);
  }
});
