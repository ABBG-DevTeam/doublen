import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { env, isSupabaseConfigured } from "@/shared/lib/env";

/**
 * Server Component / Server Action 전용. 쿠키 기반 세션을 읽는다.
 * Server Component에서는 쿠키 쓰기가 불가능하므로 set 실패를 무시한다
 * (세션 갱신은 proxy.ts가 담당한다).
 */
export const createClient = async () => {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase가 설정되지 않았다. .env.local에 NEXT_PUBLIC_SUPABASE_URL과 " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY를 넣어라.",
    );
  }

  const cookieStore = await cookies();

  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL!,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Component에서 호출된 경우 — 무시해도 안전하다.
          }
        },
      },
    },
  );
};
