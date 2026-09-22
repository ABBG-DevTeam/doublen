import { isSupabaseConfigured } from "@/shared/lib/env";
import { createClient } from "@/shared/lib/supabase/server";
import type { Faq } from "@/features/faq/types";

/**
 * 발행된 FAQ를 사람이 정한 순서(`sort_order`)로 읽는다. 같은 값이면
 * `created_at`으로 정렬한다(SQL 주석 참고). 조회 실패 시 throw하지 않고
 * 빈 배열 — A-2 폴백 규칙(plan.md)을 그대로 따른다.
 */
export const getPublishedFaqs = async (): Promise<Faq[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("faqs")
      .select("id, question, answer_html")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error || !data) return [];

    return data.map((row) => ({
      id: row.id,
      question: row.question,
      answerHtml: row.answer_html,
    }));
  } catch {
    return [];
  }
};
