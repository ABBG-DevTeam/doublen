import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ASSETS, STOCK } from "./assets";
import { IMAGE_PLACEHOLDERS } from "./image-placeholders";
import { NO_BLUR_PLACEHOLDER } from "./image-placeholder-policy";

/**
 * `image-placeholders.ts`는 생성물이라 원본 이미지와 **어긋날 수 있다.**
 * 2026-09-08에 파일만 바꾸고 관련 상수를 안 고쳐서 문제가 된 전례가 있다
 * (CLAUDE.md §25). 사람이 "생성 스크립트를 다시 돌렸는지" 기억하게 두면
 * 언젠가 틀리므로, 여기서 해시로 대조한다.
 */
const PUBLIC_DIR = path.resolve(__dirname, "../../../public");

const readAsset = (publicPath: string) =>
  readFileSync(path.join(PUBLIC_DIR, publicPath.slice(1)));

describe("blur 플레이스홀더", () => {
  const entries = Object.entries(IMAGE_PLACEHOLDERS);

  it("항목이 있다", () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it("원본 파일과 해시가 일치한다 (낡으면 실패한다)", () => {
    // 실패하면 `npm run generate:placeholders`를 돌린다
    for (const [publicPath, entry] of entries) {
      const actual = createHash("sha256")
        .update(readAsset(publicPath))
        .digest("hex")
        .slice(0, 12);
      expect(actual, `${publicPath} — 생성물이 낡았다`).toBe(entry.srcHash);
    }
  });

  it("data URI 형식이고 충분히 작다", () => {
    for (const [publicPath, entry] of entries) {
      expect(entry.blurDataURL, publicPath).toMatch(
        /^data:image\/webp;base64,[A-Za-z0-9+/=]+$/,
      );
      // HTML에 인라인되므로 커지면 문서가 무거워진다
      expect(entry.blurDataURL.length, publicPath).toBeLessThan(2000);
    }
  });

  it("해상도가 0이 아니다", () => {
    for (const [publicPath, entry] of entries) {
      expect(entry.width, publicPath).toBeGreaterThan(0);
      expect(entry.height, publicPath).toBeGreaterThan(0);
    }
  });

  it("코드가 쓰는 모든 사진에 플레이스홀더가 있다", () => {
    // 여기서 빠지면 그 이미지는 로딩 중 빈 상자로 보인다
    const used = [
      ...ASSETS.dishes,
      ...ASSETS.stores,
      ASSETS.dishHero,
      ASSETS.signboard,
      ...Object.values(STOCK).map((s) => s.src),
    ];
    for (const src of used) {
      expect(IMAGE_PLACEHOLDERS[src], `${src} 항목이 없다`).toBeDefined();
    }
  });

  it("blur를 쓰지 않기로 한 자산은 그 이유가 기록돼 있다", () => {
    // 투명 컷아웃에 blur를 깔면 뒤에 얼룩이 남는다 — 규칙은 DESIGN.md
    for (const src of Object.keys(NO_BLUR_PLACEHOLDER)) {
      expect(IMAGE_PLACEHOLDERS[src], `${src}`).toBeDefined();
      expect(NO_BLUR_PLACEHOLDER[src]?.trim().length, src).toBeGreaterThan(10);
    }
  });
});
