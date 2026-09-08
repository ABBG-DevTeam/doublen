import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { env, isRevalidateConfigured } from "@/shared/lib/env";

/**
 * 관리자(double-n-admin)가 콘텐츠 저장 후 이 사이트의 캐시를 무효화하는
 * 엔드포인트다(A-7). 계약은 관리자 리포의 `shared/lib/revalidate.ts`가
 * 먼저 정의해뒀다: `POST` + 헤더 `Authorization: Bearer {REVALIDATE_SECRET}`
 * + JSON 바디 `{ paths: string[] }`.
 *
 * 분리해서 생긴 비용이므로 실패를 삼키지 않는다(plan.md A-7) — 시크릿
 * 불일치·잘못된 바디는 각각 명확한 상태 코드로 알린다.
 */
const bodySchema = z.object({
  paths: z.array(z.string().min(1)).min(1),
});

export const POST = async (request: Request) => {
  if (!isRevalidateConfigured) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET이 설정되지 않았다" },
      { status: 503 },
    );
  }

  const authorization = request.headers.get("authorization");
  if (authorization !== `Bearer ${env.REVALIDATE_SECRET}`) {
    return NextResponse.json({ error: "인증 실패" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "요청 본문이 올바르지 않다. { paths: string[] }가 필요하다" },
      { status: 400 },
    );
  }

  for (const path of parsed.data.paths) {
    revalidatePath(path);
  }

  return NextResponse.json({ revalidated: true, paths: parsed.data.paths });
};
