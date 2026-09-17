import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  eslintConfigPrettier,
  globalIgnores([
    ".next/**",
    // 상대 패턴은 worktree 안쪽 빌드 산출물을 걸러내지 못한다.
    // 이걸 빼두면 lint가 수천 건의 산출물 오류를 뱉어 센서 자체가 무의미해진다.
    "**/.next/**",
    // e2e 전용 빌드 산출물 (playwright.config.ts). 빼두면 위와 같은 이유로
    // lint가 수천 건을 뱉는다.
    ".next-e2e/**",
    "**/.next-e2e/**",
    // `vercel build` 산출물. 로컬에서 스케줄·함수 설정을 확인하려면 이 명령을
    // 써야 하는데, 빼두면 lint가 수천 건을 뱉어 pre-commit의 make check가
    // 엉뚱한 이유로 커밋을 거절한다 (2026-12-15에 실제로 겪음).
    ".vercel/**",
    "**/.vercel/**",
    ".claude/worktrees/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
