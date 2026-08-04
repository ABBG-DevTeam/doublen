import { z } from "zod";

/**
 * 환경 변수 검증 (CLAUDE.md §20). `process.env`를 코드 곳곳에서 직접 참조하지
 * 않고 이 모듈만 쓴다.
 *
 * Supabase 값은 **선택**이다. 이 사이트의 본체는 정적 마케팅 페이지이고
 * Supabase는 파트너십 문의 저장에만 쓰이므로, 설정 전에도 사이트가 떠야 한다.
 * 필수로 두면 프로젝트 생성 전까지 전 페이지가 죽는다(2026-09-03에 실제로 겪음).
 *
 * NEXT_PUBLIC_* 는 Next가 빌드 시 인라인하도록 반드시 리터럴로 참조한다 —
 * process.env[key] 처럼 동적으로 접근하면 클라이언트 번들에서 undefined가 된다.
 */
/**
 * 빈 문자열은 **"설정 안 됨"으로 취급한다.**
 *
 * `.optional()`은 `undefined`만 건너뛰므로, 빈 문자열은 값으로 보고 `.url()`
 * 검증에 걸려 throw한다. 그러면 Vercel에 환경변수를 만들어두고 값을 비워둔
 * 것만으로 사이트 전체가 죽는다 — `isSupabaseConfigured`는 이미 빈 값을
 * false로 보는데 스키마만 다르게 보던 불일치였다.
 *
 * E2E도 이 동작에 의존한다(`playwright.config.ts`가 빈 값으로 덮어써서
 * Supabase 미설정 상태를 만든다). `env.test.ts`가 고정한다.
 */
const emptyAsUndefined = (value: unknown) => (value === "" ? undefined : value);

/**
 * `z.url()`만으로는 부족하다 — WHATWG URL 파서는 스킴을 가리지 않아서
 * `htp:/oops` 같은 오타도 통과시킨다(테스트를 쓰다가 실제로 발견했다).
 * 그러면 오타 난 Supabase 주소가 "설정됨"으로 인식돼, 폼이 원인 불명의
 * "Something went wrong"만 뱉는다. 여기 오는 값은 전부 웹 주소이므로
 * http(s)를 강제한다.
 */
const httpUrl = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), {
    message: "http:// 또는 https:// 로 시작해야 한다",
  });

const schema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.preprocess(emptyAsUndefined, httpUrl.optional()),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.preprocess(
    emptyAsUndefined,
    z.string().min(1).optional(),
  ),
  /** 절대 URL이 필요한 메타데이터(OG/트위터/사이트맵)의 기준 주소. */
  NEXT_PUBLIC_SITE_URL: z.preprocess(emptyAsUndefined, httpUrl.optional()),
  /**
   * 관리자(double-n-admin)가 콘텐츠 저장 후 이 사이트의 캐시를 무효화할 때
   * 보내는 `Authorization: Bearer {값}`과 대조하는 시크릿(A-7). 관리자 쪽
   * `REVALIDATE_SECRET`과 **반드시 같은 값**이어야 한다. **서버 전용이므로
   * NEXT_PUBLIC_ 접두사를 붙이지 않는다** — 붙이면 시크릿이 브라우저
   * 번들에 그대로 들어간다.
   */
  REVALIDATE_SECRET: z.preprocess(
    emptyAsUndefined,
    z.string().min(1).optional(),
  ),
});

/** 스키마가 선언하는 키 목록. `env.test.ts`가 비밀값 접두사 규칙 검사에 쓴다. */
export const ENV_KEYS = Object.keys(schema.shape) as (keyof z.infer<
  typeof schema
>)[];

const parsed = schema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
});

if (!parsed.success) {
  // 값이 "없는" 것은 허용하지만 "형식이 틀린" 것은 즉시 알린다.
  throw new Error(
    `환경 변수 형식 오류:\n${JSON.stringify(parsed.error.flatten().fieldErrors, null, 2)}`,
  );
}

export const env = parsed.data;

/** Supabase가 설정돼 있는지. false면 관련 기능을 건너뛴다. */
export const isSupabaseConfigured =
  Boolean(env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

/**
 * 사이트의 절대 주소. OG 이미지·사이트맵·canonical은 상대 경로로는 못 쓴다.
 *
 * 기본값은 현재 Vercel 주소다 — `double-n.vercel.app`은 다른 계정이 선점해
 * 접미사가 붙었고, 고객사 실제 도메인이 정해지면 **여기를 고치는 게 아니라**
 * Vercel 환경변수 `NEXT_PUBLIC_SITE_URL`을 넣고 재배포한다(plan.md "배포").
 */
export const SITE_URL =
  env.NEXT_PUBLIC_SITE_URL ?? "https://double-n-psi.vercel.app";

/** 재검증 엔드포인트가 시크릿 검사를 할 수 있는 상태인지(A-7). */
export const isRevalidateConfigured = Boolean(env.REVALIDATE_SECRET);
