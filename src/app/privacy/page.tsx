import type { Metadata } from "next";
import { getLatestPrivacyVersion } from "@/features/privacy/api/queries";
import { Reveal } from "@/shared/components/reveal";
import { ControllerBand } from "./_components/controller-band";
import { DefaultPrivacyNotice } from "./_components/default-privacy-notice";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Double N Corporation handles the details you send through the partnership enquiry form: what we collect, where it is stored, how long we keep it, and how to have it removed.",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Privacy — A-8. 관리자(double-n-admin)가 발행한 최신 `privacy_versions`가
 * 있으면 그 본문을 `.rich-text`로 렌더하고, 없으면 2026-09-04에 공개한
 * 코드 기본 문안(`DefaultPrivacyNotice`)으로 폴백한다 — 법적 문서라 빈
 * 화면일 수 없다(plan.md A-8, A-2 폴백 규칙의 유일한 예외).
 *
 * "Who is responsible"(회사 등록 정보) 마감 밴드는 어느 경우든 항상 그린다
 * — 관리자가 작성하는 본문에 회사 등록 정보까지 넣게 하지 않는다.
 */
export default async function PrivacyPage() {
  const version = await getLatestPrivacyVersion();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Privacy
          </p>
          {version ? (
            <h1 className="text-display-lg sm:text-display-xl mt-3 max-w-3xl">
              Our current privacy notice.
            </h1>
          ) : (
            <>
              <h1 className="text-display-lg sm:text-display-xl mt-3 max-w-3xl">
                What we do with what you send us.
              </h1>
              <p className="text-body-lg text-body mt-5 max-w-2xl">
                One form on this site collects personal data: the partnership
                enquiry form. This page explains exactly what it collects, where
                that goes, and how to have it deleted. Nothing else on this site
                tracks you.
              </p>
            </>
          )}
          <p className="text-caption text-muted-foreground mt-6">
            Last updated{" "}
            {version
              ? dateFormatter.format(new Date(version.effectiveDate))
              : "4 September 2026"}
          </p>
        </Reveal>
      </section>

      {version ? (
        <section
          aria-label="Privacy notice"
          className="mx-auto max-w-6xl px-5 pb-16 md:pb-24"
        >
          <Reveal>
            <div
              className="rich-text max-w-none"
              // 관리자 리포가 저장 시점에 sanitize-html을 통과시킨 HTML만
              // 이 컬럼에 들어온다(CLAUDE.md §16의 신뢰 경계).
              dangerouslySetInnerHTML={{ __html: version.bodyHtml }}
            />
          </Reveal>
        </section>
      ) : (
        <DefaultPrivacyNotice />
      )}

      <ControllerBand />
    </>
  );
}
