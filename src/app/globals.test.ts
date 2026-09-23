import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * 실제로 겪은 실패에서 나온 센서다.
 *
 * `DESIGN.md`는 `body-md-strong`을 500 weight로 정의하고 코드도 CTA·네비·강조
 * 라벨에 `text-body-md-strong`을 썼는데, `globals.css`의 `@theme`에
 * `--text-body-md-strong`이 **선언되지 않아** Tailwind가 그 유틸리티를 만들지
 * 않았다. 결과적으로 사이트의 모든 버튼이 16px/400으로 렌더됐다(브라우저 실측).
 *
 * **lint·typecheck·build·기존 테스트가 전부 통과한다** — 존재하지 않는
 * Tailwind 클래스는 그냥 아무 일도 하지 않기 때문이다. 그래서 세 방향으로 막는다:
 *
 * 1. 코드가 쓰는 `text-*`가 전부 실제 토큰으로 해석되는가 (사용 지점)
 * 2. DESIGN.md의 타이포 토큰이 전부 `@theme`에 매핑됐는가 (정의 지점)
 * 3. 매핑된 값이 DESIGN.md와 같은가 (양쪽 드리프트)
 *
 * 색상은 검사하지 않는다 — DESIGN.md는 `ink`/`canvas`로 부르고 `@theme`는
 * shadcn 슬롯 이름(`foreground`/`background`)으로 받으므로 이름이 1:1이
 * 아니다. 그 매핑 규칙은 "Next.js / Tailwind 매핑" 절이 산문으로 정의한다.
 */
const ROOT = process.cwd();
const GLOBALS_CSS = readFileSync(
  path.join(ROOT, "src/app/globals.css"),
  "utf8",
);
const DESIGN_MD = readFileSync(path.join(ROOT, "DESIGN.md"), "utf8");

/** `--text-*` / `--color-*` 선언에서 토큰 이름만 뽑는다(`--line-height` 같은 변형 제외). */
const declaredNames = (prefix: string) =>
  new Set(
    [...GLOBALS_CSS.matchAll(new RegExp(`--${prefix}-([a-z0-9-]+)\\s*:`, "g"))]
      .map((match) => match[1])
      .filter((name) => !name.includes("--")),
  );

const TEXT_TOKENS = declaredNames("text");
const COLOR_TOKENS = declaredNames("color");

/** `--text-<name>`의 값 세 종류를 읽는다. */
const cssTypography = (name: string) => {
  const read = (suffix: string) =>
    GLOBALS_CSS.match(
      new RegExp(`--text-${name}${suffix}\\s*:\\s*([^;]+);`),
    )?.[1].trim();
  return {
    fontSize: read(""),
    lineHeight: read("--line-height"),
    fontWeight: read("--font-weight"),
  };
};

/**
 * DESIGN.md 프론트매터의 `typography:` 블록을 읽는다. 2칸 들여쓰기가 토큰
 * 이름, 4칸이 속성이다.
 */
const designTypography = () => {
  const block = DESIGN_MD.split("\ntypography:\n")[1]?.split("\n\n")[0] ?? "";
  const tokens: Record<
    string,
    { fontSize?: string; lineHeight?: string; fontWeight?: string }
  > = {};
  let current = "";
  for (const line of block.split("\n")) {
    const name = line.match(/^ {2}([a-z0-9-]+):\s*$/);
    if (name) {
      current = name[1];
      tokens[current] = {};
      continue;
    }
    const prop = line.match(/^ {4}(fontSize|lineHeight|fontWeight):\s*(.+)$/);
    if (prop && current) {
      tokens[current][prop[1] as "fontSize"] = prop[2].trim();
    }
  }
  return tokens;
};

const DESIGN_TYPOGRAPHY = designTypography();

/** 타이포 스케일과 무관해 토큰이 없는 것이 정상인 `text-*` 유틸리티. */
const BUILTIN_TEXT_UTILITIES = new Set([
  // 색 — Tailwind 기본값. 검정 밴드 위 흰 텍스트에 쓴다
  "white",
  "black",
  "transparent",
  "current",
  "inherit",
  // 정렬·줄바꿈 — 타이포 스케일이 아니라 레이아웃 유틸리티
  "left",
  "center",
  "right",
  "justify",
  "start",
  "end",
  "wrap",
  "nowrap",
  "balance",
  "pretty",
  "ellipsis",
  "clip",
]);

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx$/.test(full) ? [full] : [];
  });

describe("타이포 토큰이 실제로 존재하는가", () => {
  it("DESIGN.md의 모든 타이포 토큰이 @theme에 매핑돼 있다", () => {
    // 값이 완전히 같은 다른 토큰으로 대체된 경우는 통과시킨다 —
    // 원본의 `button-md`는 `body-md-strong`과 16px/500/20px로 동일하다.
    const mappedValues = [...TEXT_TOKENS].map((name) =>
      JSON.stringify(cssTypography(name)),
    );

    const unmapped = Object.entries(DESIGN_TYPOGRAPHY).filter(
      ([name, spec]) =>
        !TEXT_TOKENS.has(name) &&
        !mappedValues.includes(
          JSON.stringify({
            fontSize: spec.fontSize,
            lineHeight: spec.lineHeight,
            fontWeight: spec.fontWeight,
          }),
        ),
    );

    expect(
      unmapped.map(([name]) => name),
      "DESIGN.md에 있는데 globals.css @theme에 없다 (클래스가 조용히 무시된다)",
    ).toEqual([]);
  });

  it("매핑된 값이 DESIGN.md와 일치한다", () => {
    for (const [name, spec] of Object.entries(DESIGN_TYPOGRAPHY)) {
      if (!TEXT_TOKENS.has(name)) continue;
      expect(cssTypography(name), name).toEqual({
        fontSize: spec.fontSize,
        lineHeight: spec.lineHeight,
        fontWeight: spec.fontWeight,
      });
    }
  });

  it("DESIGN.md 파싱이 실제로 토큰을 찾았다", () => {
    // 프론트매터 형식이 바뀌어 파서가 빈 객체를 내놓으면 위 두 검사가
    // 조용히 통과해버린다. 파서 자체가 죽지 않았는지 먼저 확인한다.
    expect(Object.keys(DESIGN_TYPOGRAPHY).length).toBeGreaterThan(8);
    expect(DESIGN_TYPOGRAPHY["body-md-strong"]?.fontWeight).toBe("500");
  });
});

describe("코드가 쓰는 text-* 유틸리티", () => {
  const files = sourceFiles(path.join(ROOT, "src"));

  it("스캔할 소스 파일을 찾았다", () => {
    expect(files.length).toBeGreaterThan(5);
  });

  it("전부 실제 토큰이나 Tailwind 기본 유틸리티로 해석된다", () => {
    const unresolved: string[] = [];

    for (const file of files) {
      const contents = readFileSync(file, "utf8");
      for (const match of contents.matchAll(
        /\btext-([a-z0-9]+(?:-[a-z0-9]+)*)/g,
      )) {
        const name = match[1];
        if (
          TEXT_TOKENS.has(name) ||
          COLOR_TOKENS.has(name) ||
          BUILTIN_TEXT_UTILITIES.has(name)
        ) {
          continue;
        }
        unresolved.push(`${path.relative(ROOT, file)}: text-${name}`);
      }
    }

    // 존재하지 않는 Tailwind 클래스는 에러가 아니라 **무시**된다.
    // 그래서 여기서 잡지 못하면 화면을 눈으로 봐야만 알 수 있다.
    expect([...new Set(unresolved)]).toEqual([]);
  });
});
