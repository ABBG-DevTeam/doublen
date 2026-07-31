import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { env, isSupabaseConfigured } from "@/shared/lib/env";

/**
 * proxy.ts에서 호출해 세션을 갱신한다.
 *
 * Supabase가 설정되지 않았으면 아무것도 하지 않고 요청을 그대로 통과시킨다.
 * 여기서 하드 실패하면 프록시가 모든 요청에 걸려 있으므로 **사이트 전체가
 * 404가 된다** (2026-09-03에 실제로 겪음).
 */
export const updateSession = async (request: NextRequest) => {
  if (!isSupabaseConfigured) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL!,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // getClaims()를 호출해야 만료된 토큰이 갱신된다.
  await supabase.auth.getClaims();

  return response;
};
