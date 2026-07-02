"use server";

import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";
import { COMPANY } from "@/shared/constants/company";
import {
  partnershipInquirySchema,
  type PartnershipInquiryState,
} from "@/features/partnership/schema";

/**
 * 파트너십 문의 제출. Supabase 프로젝트가 아직 없는 상태에서도 폼이 죽지
 * 않도록, 미설정이면 DB에 쓰지 않고 이메일 폴백을 안내한다
 * (env.ts / proxy.ts와 동일한 우아한 성능저하 원칙 — CLAUDE.md ANTI-PATTERNS
 * 2026-09-03 참고).
 *
 * Supabase 연결 후에는 `partnership_inquiries` 테이블에 anon key로 INSERT만
 * 허용하는 RLS 정책을 걸어 쓴다(SELECT 정책은 별도 두지 않는다 — 공개
 * 조회가 필요 없는 데이터).
 */
export async function submitPartnershipInquiry(
  _prevState: PartnershipInquiryState,
  formData: FormData,
): Promise<PartnershipInquiryState> {
  const parsed = partnershipInquirySchema.safeParse({
    // <select>의 현재 선택 옵션이 disabled(플레이스홀더)면 formData.get이
    // null을 반환한다 — 그러면 zod의 base string() 타입 체크가 커스텀
    // .min() 메시지보다 먼저 실패해 "expected string, received null" 같은
    // zod 기본 메시지가 나간다. 모든 필드를 "" 기본값으로 방어한다.
    market: formData.get("market") ?? "",
    email: formData.get("email") ?? "",
    company: formData.get("company") ?? "",
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!isSupabaseConfigured) {
    return {
      status: "unconfigured",
      message: `This form isn't connected yet. Please email us directly at ${COMPANY.email} and we'll follow up.`,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("partnership_inquiries").insert({
    market: parsed.data.market,
    email: parsed.data.email,
    company: parsed.data.company || null,
    message: parsed.data.message || null,
  });

  if (error) {
    return {
      status: "error",
      message:
        "Something went wrong on our end. Please try again, or email us directly.",
    };
  }

  return { status: "success" };
}
