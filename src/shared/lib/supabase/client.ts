import { createBrowserClient } from "@supabase/ssr";
import { env, isSupabaseConfigured } from "@/shared/lib/env";

/**
 * Client Component 전용 브라우저 클라이언트.
 * Supabase 미설정 시 명확한 에러를 던진다 — 호출부가 isSupabaseConfigured로
 * 먼저 확인해야 한다.
 */
export const createClient = () => {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase가 설정되지 않았다. .env.local에 NEXT_PUBLIC_SUPABASE_URL과 " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY를 넣어라.",
    );
  }
  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL!,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
};
