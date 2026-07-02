import { z } from "zod";

/**
 * 파트너십 문의 폼 스키마. React Hook Form(클라이언트)과 Server Action(서버)이
 * 이 스키마를 공유한다 — 검증 로직을 두 곳에 따로 작성하지 않는다.
 */
export const partnershipInquirySchema = z.object({
  // 길이 상한은 DB의 CHECK 제약과 **같은 값이어야 한다**
  // (`supabase/migrations/0001_partnership_inquiries.sql`). 한쪽만 바꾸면
  // 앱이 통과시킨 값을 DB가 거절해서 문의가 통째로 유실된다.
  // market/email 상한은 사람이 폼으로는 넘길 수 없는 값이라, 스크립트로
  // 직접 POST하는 경우를 막는 용도다.
  market: z
    .string()
    .min(1, "Please select a market.")
    .max(120, "Select a market from the list."),
  email: z
    .string()
    .min(1, "Work email is required.")
    .max(254, "Keep it under 254 characters.")
    .email("Enter a valid email address."),
  company: z
    .string()
    .max(120, "Keep it under 120 characters.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .max(1000, "Keep your message under 1000 characters.")
    .optional()
    .or(z.literal("")),
});

export type PartnershipInquiryInput = z.infer<typeof partnershipInquirySchema>;

/**
 * Server Action의 상태 타입 + 초기값. "use server" 파일은 async 함수만
 * export할 수 있어서(2026-09-03에 실제로 겪음 — 아래 ANTI-PATTERNS 참고) 이
 * 상수는 actions.ts가 아니라 여기 둔다.
 */
export type PartnershipInquiryState = {
  status: "idle" | "success" | "error" | "unconfigured";
  message?: string;
  errors?: Record<string, string[]>;
};

export const initialPartnershipInquiryState: PartnershipInquiryState = {
  status: "idle",
};
