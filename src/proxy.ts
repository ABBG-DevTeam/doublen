import { type NextRequest } from "next/server";
import { updateSession } from "@/shared/lib/supabase/middleware";

/**
 * Next.js 16에서 middleware.ts가 proxy.ts로 이름이 바뀌었다.
 * Supabase 세션 쿠키를 갱신하는 것이 유일한 책임이며, 라우트 접근 제어가
 * 필요해지면 updateSession의 응답을 받아 이 함수에서 리다이렉트를 결정한다.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
