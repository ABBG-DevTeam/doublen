import { COMPANY } from "@/shared/constants/company";
import { Reveal } from "@/shared/components/reveal";

/**
 * A-8 폴백 본문 — 관리자(double-n-admin)가 아직 `privacy_versions`를
 * 발행하지 않았을 때 이 코드가 표시된다. 법적 문서라 빈 화면일 수 없다
 * (plan.md A-8).
 *
 * 2026-09-04 공개 당시 작성한 원문 그대로다. **본문의 사실관계는 지어낸
 * 것이 아니라 코드에서 확인한 것이다:**
 * - 수집 항목 4개 = `features/partnership/schema.ts`의 Zod 스키마
 * - 저장 위치 = `partnership_inquiries` 테이블(Supabase), RLS로 공개 조회 차단
 * - 쿠키/추적 없음 = 프로덕션에서 `document.cookie`·localStorage·
 *   sessionStorage가 모두 비어 있는 것을 확인했다(애널리틱스 미설치)
 * - "브라우저가 Supabase에 직접 접속하지 않는다" = 프로덕션 JS 번들에
 *   Supabase URL이 없는 것을 확인했다(폼이 Server Action 전용이라 그렇다)
 * 이 중 하나라도 코드가 바뀌면 이 페이지도 함께 고친다.
 *
 * **아직 구체값이 없는 두 곳**(보관 기간의 개월 수, Supabase 저장 리전)은
 * 고객사·법무만 답할 수 있어 숫자를 지어내지 않았다. 대신 지킬 수 있는
 * 약속만 문장으로 적었다("요청하면 지운다", "물어보면 알려준다").
 */
export function DefaultPrivacyNotice() {
  return (
    <>
      {/* 수집 항목 */}
      <section
        aria-labelledby="collect-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-20"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            What we collect
          </p>
          <h2 id="collect-heading" className="text-display-lg mt-3 max-w-2xl">
            Four fields, and nothing else.
          </h2>
          <p className="text-body-md text-body mt-5 max-w-2xl">
            The partnership enquiry form asks for the following. Two of them are
            optional, and leaving them blank does not stop you from sending an
            enquiry.
          </p>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-display-sm">Target market</dt>
              <dd className="text-body-md text-body mt-2">
                The country or region you want to open in. Required, so that the
                first reply can be about your territory.
              </dd>
            </div>
            <div>
              <dt className="text-display-sm">Work email</dt>
              <dd className="text-body-md text-body mt-2">
                Required. It is the only way we can reply to you.
              </dd>
            </div>
            <div>
              <dt className="text-display-sm">Company</dt>
              <dd className="text-body-md text-body mt-2">
                Optional. Helps us understand who we are talking to before the
                first call.
              </dd>
            </div>
            <div>
              <dt className="text-display-sm">Message</dt>
              <dd className="text-body-md text-body mt-2">
                Optional. Whatever you choose to tell us. Please do not include
                sensitive personal details here.
              </dd>
            </div>
          </dl>

          <p className="text-body-md text-body mt-8 max-w-2xl">
            We do not ask for your name, phone number, address, or any financial
            or identity document through this site. If a later stage of the
            partnership process needs those, we will ask for them directly and
            explain why at that point.
          </p>
        </Reveal>
      </section>

      {/* 이용 목적과 근거 */}
      <section
        aria-labelledby="use-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              Why we hold it
            </p>
            <h2 id="use-heading" className="text-display-lg mt-3 max-w-2xl">
              To answer your enquiry. That is the whole purpose.
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-display-sm">What we use it for</h3>
                <p className="text-body-md text-body mt-2">
                  Replying to you, sending the master franchise brief you asked
                  for, and continuing that conversation. Nothing else.
                </p>
              </div>
              <div>
                <h3 className="text-display-sm">What we never do</h3>
                <p className="text-body-md text-body mt-2">
                  We do not sell or rent your details, share them with other
                  companies for their own marketing, add you to a newsletter, or
                  use them to build advertising profiles.
                </p>
              </div>
              <div>
                <h3 className="text-display-sm">Our legal basis</h3>
                <p className="text-body-md text-body mt-2">
                  You contacted us about a possible business relationship, so we
                  handle your details to take steps at your request and on our
                  legitimate interest in responding to business enquiries. You
                  can ask us to stop at any time.
                </p>
              </div>
              <div>
                <h3 className="text-display-sm">Automated decisions</h3>
                <p className="text-body-md text-body mt-2">
                  None. Every enquiry is read by a person at our head office in
                  Seoul. No scoring, profiling, or automated rejection is
                  applied to what you send.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 저장 위치와 처리자 */}
      <section
        aria-labelledby="storage-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Where it goes
          </p>
          <h2 id="storage-heading" className="text-display-lg mt-3 max-w-2xl">
            Two service providers, both under contract.
          </h2>

          <dl className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <dt className="text-display-sm">Supabase</dt>
              <dd className="text-body-md text-body mt-2">
                Hosts the database your enquiry is written to. Your browser
                never contacts it directly. The form posts to our own server,
                which writes the record. The record is not publicly readable
                either: the site has permission to add enquiries, not to read
                them back. Our staff read them through an access-controlled
                dashboard.
              </dd>
            </div>
            <div>
              <dt className="text-display-sm">Vercel</dt>
              <dd className="text-body-md text-body mt-2">
                Hosts and serves this website. Like any web host, it processes
                the technical request data needed to deliver pages to your
                browser.
              </dd>
            </div>
          </dl>

          <div className="border-border mt-10 max-w-2xl border-l-2 py-1 pl-5">
            <h3 className="text-body-md-strong">
              If you are writing from outside Korea
            </h3>
            <p className="text-body-md text-body mt-2">
              Double N Corporation is based in Seoul, Republic of Korea, so your
              enquiry is read and answered there, and our service providers may
              hold the record on servers outside the country you wrote from. If
              you want to know exactly where your enquiry is stored before you
              send it, ask us at{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-link text-body-md-strong underline underline-offset-4"
              >
                {COMPANY.email}
              </a>{" "}
              and we will tell you.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 보관 기간 */}
      <section
        aria-labelledby="retention-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              How long we keep it
            </p>
            <h2
              id="retention-heading"
              className="text-display-lg mt-3 max-w-2xl"
            >
              Until the conversation is over, or until you ask us to delete it.
            </h2>
            <p className="text-body-md text-body mt-5 max-w-2xl">
              We keep your enquiry while we are in contact about a possible
              partnership, and for a reasonable period afterwards in case the
              conversation picks up again. Master franchise discussions often
              pause and resume over months.
            </p>
            <p className="text-body-md text-body mt-4 max-w-2xl">
              You do not have to wait for that. Ask us to delete your enquiry
              and we delete it, whatever stage the conversation is at, and
              without asking you for a reason. Where the law requires us to keep
              a specific record for longer, we will tell you which record and
              why rather than simply refusing.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 쿠키 */}
      <section
        aria-labelledby="cookies-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Cookies and tracking
          </p>
          <h2 id="cookies-heading" className="text-display-lg mt-3 max-w-2xl">
            This site does not track you.
          </h2>
          <p className="text-body-md text-body mt-5 max-w-2xl">
            No analytics, no advertising pixels, no third-party trackers, and no
            cookies stored on your device, which is why you were never asked to
            accept any. Reading this site leaves nothing behind in your browser.
            The only personal data we receive is what you type into the
            partnership enquiry form and choose to send.
          </p>
        </Reveal>
      </section>

      {/* 권리 */}
      <section
        aria-labelledby="rights-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              Your rights
            </p>
            <h2 id="rights-heading" className="text-display-lg mt-3 max-w-2xl">
              Ask us, and we act on it.
            </h2>
            <p className="text-body-md text-body mt-5 max-w-2xl">
              You can ask us to show you what we hold about you, correct it,
              delete it, or stop using it. Depending on where you live you may
              also have the right to receive a copy in a portable format, or to
              object to our handling of it.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-display-sm">How to ask</h3>
                <p className="text-body-md text-body mt-2">
                  Email{" "}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-link text-body-md-strong underline underline-offset-4"
                  >
                    {COMPANY.email}
                  </a>{" "}
                  from the address you used to contact us, and tell us what you
                  want done. We do not require a specific form of words.
                </p>
              </div>
              <div>
                <h3 className="text-display-sm">What happens next</h3>
                <p className="text-body-md text-body mt-2">
                  We confirm receipt and act within one month. If we need longer
                  because the request is complex, we will tell you why before
                  that month is up.
                </p>
              </div>
            </div>

            <p className="text-body-md text-body mt-8 max-w-2xl">
              If you are in the EU, the UK, or another region with a data
              protection authority, you also have the right to complain to that
              authority. We would rather you told us first so we can put it
              right.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
