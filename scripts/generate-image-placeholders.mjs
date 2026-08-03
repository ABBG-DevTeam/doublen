/**
 * `public/`의 사진에서 blur 플레이스홀더(LQIP)를 만들어
 * `src/shared/constants/image-placeholders.ts`에 박아 넣는다.
 *
 * 왜 런타임이 아니라 생성물인가: `next/image`의 `placeholder="blur"`는 문자열
 * `src`에 대해 `blurDataURL`을 직접 요구한다. 서버에서 매 요청마다 파일을 읽어
 * 만들면 정적 페이지가 동적으로 바뀌므로, 커밋된 상수로 둔다.
 *
 * 낡음 감지: 각 항목에 원본 파일의 sha256 앞 12자를 함께 적는다. 이미지를
 * 교체하고 이 스크립트를 다시 돌리지 않으면 `image-placeholders.test.ts`가
 * 해시 불일치로 실패한다. (2026-09-08에 파일만 바꾸고 다른 곳을 안 고쳐서
 * 문제가 된 전례가 있다 — CLAUDE.md §25)
 *
 * 실행: npm run generate:placeholders
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { glob } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_FILE = path.join(ROOT, "src/shared/constants/image-placeholders.ts");

/** LQIP 가로 픽셀. 16px면 data URI가 400바이트 안쪽이고 형태는 충분히 남는다. */
const LQIP_WIDTH = 16;

const collect = async () => {
  const found = [];
  for (const dir of ["photos", "brand"]) {
    for await (const entry of glob("**/*.{jpg,jpeg,png}", {
      cwd: path.join(PUBLIC_DIR, dir),
    })) {
      found.push(`/${dir}/${entry.split(path.sep).join("/")}`);
    }
  }
  return found.sort();
};

const buildEntry = async (publicPath) => {
  const filePath = path.join(PUBLIC_DIR, publicPath.slice(1));
  const bytes = await readFile(filePath);
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);

  const image = sharp(bytes);
  const { width, height } = await image.metadata();

  // 알파를 살려야 하는 컷아웃(간판·요리 PNG)도 webp로 그대로 담긴다.
  const lqip = await image
    .resize({ width: LQIP_WIDTH, kernel: "lanczos3" })
    .webp({ quality: 55, alphaQuality: 60 })
    .toBuffer();

  return {
    publicPath,
    width,
    height,
    hash,
    blurDataURL: `data:image/webp;base64,${lqip.toString("base64")}`,
  };
};

const render = (entries) => {
  const body = entries
    .map(
      (e) => `  "${e.publicPath}": {
    width: ${e.width},
    height: ${e.height},
    srcHash: "${e.hash}",
    blurDataURL:
      "${e.blurDataURL}",
  },`,
    )
    .join("\n");

  return `// 이 파일은 생성물이다. 직접 고치지 말고 \`npm run generate:placeholders\`를 돌린다.
// 생성 스크립트: scripts/generate-image-placeholders.mjs

/** 원본 파일에서 뽑은 blur 플레이스홀더. \`srcHash\`는 낡음 감지용이다. */
export type ImagePlaceholder = {
  width: number;
  height: number;
  /** 원본 파일 sha256 앞 12자. \`image-placeholders.test.ts\`가 대조한다. */
  srcHash: string;
  /** \`next/image\`의 \`blurDataURL\`에 그대로 넘긴다. */
  blurDataURL: string;
};

export const IMAGE_PLACEHOLDERS: Readonly<
  Record<string, ImagePlaceholder>
> = {
${body}
};
`;
};

const entries = [];
for (const publicPath of await collect()) {
  entries.push(await buildEntry(publicPath));
}
await writeFile(OUT_FILE, render(entries), "utf8");

const biggest = Math.max(...entries.map((e) => e.blurDataURL.length));
console.log(
  `${entries.length}개 플레이스홀더를 ${path.relative(ROOT, OUT_FILE)}에 썼다 ` +
    `(가장 큰 data URI ${biggest}바이트).`,
);
