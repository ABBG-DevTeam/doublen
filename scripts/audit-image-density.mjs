/**
 * 모든 페이지의 이미지가 **레티나에서 확대되고 있는지** 측정한다.
 *
 * 밀도 = (실제 전송 픽셀 폭) / (표시 CSS 폭 × 2). 1.0 미만이면 확대 중이다.
 * `naturalWidth`는 srcset 밀도로 나눠진 값이라 쓸 수 없다(CLAUDE.md §25) —
 * 그래서 전송 URL의 `w` 파라미터와 마스터 파일의 실제 폭 중 작은 쪽을 쓴다.
 *
 * DESIGN.md "이미지 화질의 남은 상한" 표가 이 스크립트의 출력이다. 이미지나
 * 레이아웃을 바꾼 뒤 그 표를 갱신할 때 다시 돌린다.
 *
 * 실행: npm run dev 를 띄운 뒤 npm run audit:images
 */
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const BASE = process.env.BASE_URL ?? "http://localhost:3216";
const PAGES = ["/", "/about", "/brands", "/system", "/partnership", "/contact"];
const PUBLIC_DIR = path.resolve(import.meta.dirname, "../public");

/**
 * 마스터 파일의 실제 크기. Next는 이보다 크게 늘리지 않으므로 폭은 전송
 * 상한이 되고, 비율은 `object-fit` 배율 계산에 쓴다.
 *
 * 브라우저의 `naturalWidth`를 쓰면 안 된다 — srcset 밀도로 나눠진 값이다
 * (CLAUDE.md §25).
 */
const masterSize = async (publicPath) => {
  try {
    const { width, height } = await sharp(
      path.join(PUBLIC_DIR, publicPath.slice(1)),
    ).metadata();
    return { width: width ?? 0, height: height ?? 0 };
  } catch {
    return { width: 0, height: 0 };
  }
};

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2, // 레티나 = 요구가 가장 큰 조건
  reducedMotion: "reduce", // 리빌이 opacity:0이라 끄지 않으면 측정이 어긋난다
});
const page = await context.newPage();

const rows = new Map();
for (const route of PAGES) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  // lazy 이미지까지 실제로 로드시킨다
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
  });
  await page.waitForTimeout(700);

  const found = await page.locator("img").evaluateAll((nodes) =>
    nodes.map((node) => {
      const style = getComputedStyle(node);
      const current = node.currentSrc || node.src;
      // object-fit이 적용되는 대상은 **콘텐츠 박스**다 — 패딩(`p-4` 등)을 뺀다
      const boxW =
        node.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      const boxH =
        node.clientHeight -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom);
      return {
        file: /[?&]url=([^&]+)/.exec(current)?.[1] ?? current,
        reqW: Number(/[?&]w=(\d+)/.exec(current)?.[1] ?? 0),
        quality: Number(/[?&]q=(\d+)/.exec(current)?.[1] ?? 0),
        boxW: Math.round(boxW),
        boxH: Math.round(boxH),
        fit: style.objectFit,
      };
    }),
  );

  for (const hit of found) {
    if (!hit.boxW || !hit.file.startsWith("%2F")) continue;
    const file = decodeURIComponent(hit.file);
    const key = `${route} ${file} ${hit.boxW}x${hit.boxH}`;
    // `...hit`을 먼저 펼친다 — 뒤에 두면 인코딩된 hit.file이 디코딩된 file을 덮는다
    if (!rows.has(key)) rows.set(key, { ...hit, route, file });
  }
}
await browser.close();

const masters = new Map();
for (const row of rows.values()) {
  if (!masters.has(row.file)) masters.set(row.file, await masterSize(row.file));
}

const DPR = 2;

const table = [...rows.values()]
  .map((row) => {
    const master = masters.get(row.file) ?? { width: 0, height: 0 };
    const served = Math.min(row.reqW || Infinity, master.width || 0);

    /**
     * 실제로 화면에 그려지는 폭. `object-fit`이 박스를 채우는 배율이라
     * 컨테이너 폭과 다르다 — `contain`은 레터박스가 생겨 더 작고,
     * `cover`는 잘려나가는 만큼 더 크다. 이걸 무시하면 밀도가 틀린다.
     */
    let renderedW = row.boxW;
    if (master.width && master.height) {
      const sx = row.boxW / master.width;
      const sy = row.boxH / master.height;
      const scale = row.fit === "contain" ? Math.min(sx, sy) : Math.max(sx, sy);
      renderedW = master.width * scale;
    }

    return {
      ...row,
      served,
      renderedW: Math.round(renderedW),
      masterW: master.width,
      density: served / (renderedW * DPR),
    };
  })
  .sort((a, b) => a.density - b.density);

const pad = Math.max(...table.map((r) => r.file.length));
console.log(
  `${"페이지".padEnd(11)}${"파일".padEnd(pad)} ${"박스".padEnd(10)} ${"fit".padEnd(9)}` +
    `${"렌더폭".padEnd(7)}${"마스터".padEnd(7)}${"전송".padEnd(6)}밀도   1.0x가 되는 렌더폭`,
);
for (const row of table) {
  const flag = row.density < 0.95 ? "  <-- 확대 중" : "";
  // 마스터 해상도가 상한이므로, 밀도 1.0은 렌더폭이 마스터/DPR일 때 나온다
  const honest = Math.floor(row.masterW / DPR);
  console.log(
    `${row.route.padEnd(11)}${row.file.padEnd(pad)} ` +
      `${`${row.boxW}x${row.boxH}`.padEnd(10)} ${row.fit.padEnd(9)}` +
      `${String(row.renderedW).padEnd(7)}${String(row.masterW).padEnd(7)}` +
      `${String(row.served).padEnd(6)}${row.density.toFixed(2)}x  ${honest}px${flag}`,
  );
}
