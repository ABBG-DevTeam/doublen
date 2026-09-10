import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import { getPublishedFaqs } from "@/features/faq/api/queries";
import { Reveal } from "@/shared/components/reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about becoming a Double N Corporation franchise partner.",
};

/**
 * FAQ — A-4. DESIGN.md `faq-row`: 카드 chrome 없이 hairline 구분선,
 * 질문은 `body-md-strong`. 네이티브 `<details>`/`<summary>`를 써서
 * 접근성(키보드 토글, 스크린리더 상태 안내)과 JS 없는 환경에서의 동작을
 * 공짜로 얻는다 — 이 사이트의 "JS 없으면 noscript로 전부 노출" 원칙과
 * 결이 같다(`<details>`는 애초에 JS 없이 동작한다).
 */
export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            FAQ
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl mt-3 max-w-2xl">
            Common questions from prospective partners.
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            If your question is not here, start from the{" "}
            <a
              href="/partnership"
              className="text-foreground underline underline-offset-4"
            >
              partnership page
            </a>{" "}
            and ask us directly.
          </p>
        </Reveal>
      </section>

      <section
        aria-label="Frequently asked questions"
        className="mx-auto max-w-6xl px-5 pb-16 md:pb-24"
      >
        {faqs.length === 0 ? (
          <Reveal>
            <p className="text-body-md text-body">
              No questions published yet. Check back soon.
            </p>
          </Reveal>
        ) : (
          <div className="divide-border divide-y">
            {faqs.map((faq) => (
              <Reveal key={faq.id}>
                <details className="motion-faq group py-4">
                  <summary className="text-body-md-strong marker:content-none flex cursor-pointer list-none items-center justify-between gap-4">
                    {faq.question}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="size-4 shrink-0 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M5 7.5l5 5 5-5" />
                    </svg>
                  </summary>
                  <div
                    className="rich-text mt-3 max-w-none"
                    dangerouslySetInnerHTML={{ __html: faq.answerHtml }}
                  />
                </details>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
