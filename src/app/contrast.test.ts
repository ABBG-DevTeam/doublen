import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * 실제로 겪은 실패에서 나온 센서다.
 *
 * eyebrow 라벨이 전부 `text-muted-foreground`(당시 `#afafaf`)였는데 흰 배경에서
 * **2.19:1**이었다 — WCAG AA 본문 기준(4.5:1)의 절반도 안 된다. 12px 대문자
 * 조판이라 대형 텍스트 예외도 못 받는다. `text-ember`(#d6431b)도 폼 에러
 * 메시지와 배지에서 4.49:1 / 3.97:1로 미달이었다.
 *
 * **lint·typecheck·build·기존 테스트가 전부 통과한다** — 대비는 어느 도구도
 * 보지 않는 값이라, 사람이 스포이드로 재보기 전까지는 드러나지 않는다.
 * 그래서 두 방향으로 막는다:
 *
 * 1. 토큰 값 — 선언된 (전경, 배경) 쌍이 각자의 임계값을 넘는가
 * 2. 사용 지점 — 표면별 변형이 있는 토큰을 엉뚱한 표면에 쓰지 않았는가
 *
 * 임계값은 WCAG 2.2다: 본문 4.5:1, 대형 텍스트(≥24px 또는 ≥18.66px bold) 3:1,
 * 비텍스트 UI 요소 3:1.
 */
const ROOT = process.cwd();
const GLOBALS_CSS = readFileSync(
  path.join(ROOT, "src/app/globals.css"),
  "utf8",
);

/** `:root`에 선언된 `--<name>: #rrggbb;`를 전부 읽는다. */
const cssColors = (): Record<string, string> => {
  const root = GLOBALS_CSS.split(":root {")[1]?.split("\n}")[0] ?? "";
  return Object.fromEntries(
    [...root.matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-f]{6})\s*;/g)].map(
      (match) => [match[1], match[2]],
    ),
  );
};

const COLORS = cssColors();

const channel = (value: number) => {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** WCAG 2.2 상대 휘도. */
const luminance = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const token = (name: string) => {
  const value = COLORS[name];
  if (!value) throw new Error(`globals.css :root에 --${name}이 없다`);
  return value;
};

type Pair = {
  /** 전경 CSS 변수 이름(`--` 제외) */
  fg: string;
  /** 배경 CSS 변수 이름, 또는 `#rrggbb` 리터럴(반투명 위 합성색 등) */
  bg: string;
  /** WCAG 최소 대비 — 본문 4.5, 대형 텍스트/비텍스트 3 */
  min: number;
  /** 이 쌍이 화면 어디에 실제로 존재하는가 */
  where: string;
};

/**
 * 코드에 실제로 존재하는 조합만 적는다. 여기 없는 조합은 검사되지 않으므로,
 * 새 배경 위에 텍스트를 올릴 때 이 표에 한 줄을 함께 추가한다.
 */
const PAIRS: Pair[] = [
  // ── 본문 텍스트 역할 × 밝은 표면 셋 ──
  {
    fg: "foreground",
    bg: "background",
    min: 4.5,
    where: "모든 페이지의 제목·본문",
  },
  { fg: "body", bg: "background", min: 4.5, where: "보조 문단" },
  { fg: "body", bg: "muted", min: 4.5, where: "회색 섹션 안의 보조 문단" },
  {
    fg: "body",
    bg: "muted-softer",
    min: 4.5,
    where: "연혁 타임라인 상태 라벨",
  },
  {
    fg: "muted-foreground",
    bg: "background",
    min: 4.5,
    where: "흰 배경 섹션의 eyebrow 라벨 (12px 대문자 — 대형 예외 없음)",
  },
  {
    fg: "muted-foreground",
    bg: "muted",
    min: 4.5,
    where: "회색 섹션의 eyebrow, 폼 플레이스홀더",
  },
  {
    fg: "muted-foreground",
    bg: "muted-softer",
    min: 4.5,
    where: "연혁 섹션의 eyebrow",
  },

  // ── ember 두 변형 — 표면이 다르면 값도 다르다 ──
  {
    fg: "ember-deep",
    bg: "background",
    min: 4.5,
    where: "폼 에러 메시지(12px), /system·/partnership 번호 마커(14px)",
  },
  {
    fg: "ember-deep",
    bg: "muted-softer",
    min: 4.5,
    where: "연혁 타임라인의 연도(14px)",
  },
  {
    fg: "ember-deep",
    bg: "ember-soft",
    min: 4.5,
    where: '"Now expanding" 배지(12px)',
  },
  {
    fg: "ember",
    bg: "primary",
    min: 3,
    where: "StatBand의 0% closure — display-xl/xxl(36·52px bold)이라 대형 기준",
  },
  {
    fg: "ember",
    bg: "primary",
    min: 4.5,
    where: "검정 밴드 위 지도 마커 라벨(12px 대문자) — 대형 예외 없음",
  },
  {
    fg: "ember",
    bg: "muted-softer",
    min: 3,
    where: "연혁 타임라인의 완료 점 — 비텍스트 UI 요소",
  },

  // ── 검정 밴드 ──
  {
    fg: "primary-foreground",
    bg: "primary",
    min: 4.5,
    where: "검정 밴드·푸터의 흰 텍스트",
  },
  {
    fg: "primary-foreground",
    bg: "black-elevated",
    min: 4.5,
    where: "검정 밴드 위 카드(지도 팝오버)의 흰 텍스트",
  },

  // ── 버튼·링크 ──
  {
    fg: "primary-foreground",
    bg: "primary",
    min: 4.5,
    where: "button-primary 라벨",
  },
  {
    fg: "foreground",
    bg: "background",
    min: 4.5,
    where: "button-secondary 라벨",
  },
  {
    fg: "link",
    bg: "background",
    min: 4.5,
    where: "법적 고지 안의 인라인 링크",
  },
];

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx$/.test(full) ? [full] : [];
  });

/**
 * `text-ember`(검정 밴드용)를 쓸 수 있는 파일. 밝은 표면에서는
 * `text-ember-deep`을 써야 한다 — 값이 달라서 AA 결과가 갈린다.
 */
const EMBER_ON_DARK_FILES = new Set([
  "src/shared/components/stat-band.tsx",
  "src/shared/components/map-marker-popover.tsx",
]);

describe("색 토큰 대비 (WCAG 2.2)", () => {
  it("globals.css :root 파싱이 실제로 색을 찾았다", () => {
    // 파서가 빈 객체를 내놓으면 아래 검사가 전부 조용히 통과해버린다.
    expect(Object.keys(COLORS).length).toBeGreaterThan(8);
    expect(COLORS["muted-foreground"]).toMatch(/^#[0-9a-f]{6}$/);
  });

  it.each(PAIRS)("$fg on $bg ≥ $min:1 — $where", ({ fg, bg, min }: Pair) => {
    const foreground = token(fg);
    const background = bg.startsWith("#") ? bg : token(bg);
    const ratio = contrast(foreground, background);

    expect(
      Number(ratio.toFixed(2)),
      `${fg}(${foreground}) on ${bg}(${background})`,
    ).toBeGreaterThanOrEqual(min);
  });

  it("mute는 body보다 밝다 (역할 위계가 뒤집히지 않았다)", () => {
    // AA를 맞추려고 계속 어둡히다 보면 eyebrow가 본문보다 진해진다.
    // 그러면 "가장 밝은 텍스트 역할"이라는 정의 자체가 거짓이 된다.
    expect(luminance(token("muted-foreground"))).toBeGreaterThan(
      luminance(token("body")),
    );
  });
});

describe("표면별 ember 변형을 올바른 표면에 썼는가", () => {
  const files = sourceFiles(path.join(ROOT, "src"));

  it("스캔할 소스 파일을 찾았다", () => {
    expect(files.length).toBeGreaterThan(5);
  });

  it("text-ember는 검정 밴드 파일에서만 쓴다", () => {
    const offenders = files
      .filter((file) => /\btext-ember\b(?!-)/.test(readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT, file))
      .filter((file) => !EMBER_ON_DARK_FILES.has(file));

    // 밝은 배경에 #d6431b를 올리면 4.49:1 / 3.97:1로 AA에 못 미친다.
    // 값이 조용히 통과하는 종류의 실패라 사용 지점에서 막는다.
    expect(offenders).toEqual([]);
  });

  it("허용 목록의 파일이 실제로 존재한다", () => {
    // 파일 이름이 바뀌면 위 검사가 아무것도 막지 않게 된다.
    for (const file of EMBER_ON_DARK_FILES) {
      expect(files.map((f) => path.relative(ROOT, f))).toContain(file);
    }
  });
});
