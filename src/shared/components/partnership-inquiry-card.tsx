"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitPartnershipInquiry } from "@/features/partnership/api/actions";
import { initialPartnershipInquiryState } from "@/features/partnership/schema";
import { MARKETS, TARGET_REGIONS } from "@/shared/constants/company";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/utils";
import { pillButton } from "@/shared/ui/pill-button";

/**
 * DESIGN.md partnership-inquiry-card — 이 사이트의 시그니처 컴포넌트.
 *
 * 원본(Uber) 히어로의 ride-request 폼 카드를 계승한다. 그쪽이 방문 즉시
 * 승차 요청으로 전환시키듯, 이쪽은 방문 즉시 파트너십 문의로 전환시킨다.
 * rounded.xl 카드 + 검정 pill CTA 구조를 그대로 따른다.
 *
 * Supabase 미설정 상태에서도 폼이 죽지 않는다 — submitPartnershipInquiry가
 * "unconfigured" 상태로 이메일 폴백을 안내한다.
 */
function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={pillButton("primary", "mt-2 w-full disabled:opacity-50")}
    >
      {pending ? "Sending…" : label}
    </button>
  );
}

/**
 * `compact` — 홈 히어로 전용. 시장과 이메일 두 필드만 받는다.
 *
 * 홈과 `/partnership`이 같은 폼을 통째로 렌더해 문장 22개가 완전히 겹쳤다.
 * 폼을 홈에서 빼면 방문 즉시 전환시키는 이 카드의 존재 이유가 사라지므로,
 * **필드를 줄여 중복만 걷어낸다.** 회사·메시지는 스키마에서 이미 선택값이라
 * (`schema.ts`) 빠져도 Server Action이 그대로 접수한다 — 홈에서 제출한 리드가
 * 유실되지 않는다.
 */
export function PartnershipInquiryCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [state, formAction] = useActionState(
    submitPartnershipInquiry,
    initialPartnershipInquiryState,
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-border rounded-xl bg-white p-6 shadow-lg md:p-8"
      >
        <h2 className="text-display-sm">Thank you.</h2>
        <p className="text-body-md text-body mt-2">
          We received your enquiry and will reply within five business days.
        </p>
      </div>
    );
  }

  return (
    <div className="border-border rounded-xl bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-display-sm">
        {compact ? "Where would you open?" : "Bring us to your market"}
      </h2>
      <p className="text-body-sm text-body mt-2">
        {compact
          ? "Two fields to start. We reply with the master franchise brief."
          : "Tell us where you operate. We will send the master franchise brief."}
      </p>

      <form action={formAction} className="mt-6 flex flex-col gap-3" noValidate>
        <div>
          <label htmlFor="market" className="text-body-sm-strong block">
            Target market
          </label>
          {/* DESIGN.md `select-input` — 네이티브 화살표는 padding을 무시하고
              테두리에 붙어 다른 입력들의 텍스트 인셋과 어긋난다. 화살표를 끄고
              같은 인셋(px-4)에 chevron을 직접 얹는다. */}
          <div className="relative mt-1.5">
            <select
              id="market"
              name="market"
              defaultValue=""
              aria-invalid={Boolean(state.errors?.market)}
              aria-describedby={
                state.errors?.market ? "market-error" : undefined
              }
              className={cn(
                "text-body-md rounded-md w-full appearance-none border bg-white py-3 pr-11 pl-4",
                state.errors?.market ? "border-ember" : "border-border",
              )}
            >
              <option value="" disabled>
                Select a country or region
              </option>
              {/* 실제로 파트너를 모집 중인 시장을 먼저, 그 아래에 광역 지역을
                  둔다. 한국이 없는 것은 의도적이다 — company.ts 참고. */}
              <optgroup label="Markets we're opening">
                {MARKETS.filter((m) => m.status === "expanding").map((m) => (
                  <option key={m.country} value={m.country}>
                    {m.country}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Other regions">
                {TARGET_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </optgroup>
              <option value="other">Other (tell us in the message)</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="text-muted-foreground pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2"
            >
              <path
                d="M1 1.5 6 6.5 11 1.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {state.errors?.market ? (
            <p id="market-error" className="text-caption text-ember-deep mt-1">
              {state.errors.market[0]}
            </p>
          ) : null}
        </div>

        {compact ? null : (
          <div>
            <label htmlFor="company" className="text-body-sm-strong block">
              Company{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your company name"
              className="border-border text-body-md rounded-md mt-1.5 w-full border px-4 py-3"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="text-body-sm-strong block">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? "email-error" : undefined}
            className={cn(
              "text-body-md rounded-md mt-1.5 w-full border px-4 py-3",
              state.errors?.email ? "border-ember" : "border-border",
            )}
          />
          {state.errors?.email ? (
            <p id="email-error" className="text-caption text-ember-deep mt-1">
              {state.errors.email[0]}
            </p>
          ) : null}
        </div>

        {compact ? null : (
          <div>
            <label htmlFor="message" className="text-body-sm-strong block">
              Message{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="Your background in F&B, target cities, timeline…"
              className="border-border text-body-md rounded-md mt-1.5 w-full border px-4 py-3"
            />
          </div>
        )}

        <SubmitButton
          label={compact ? "Request the brief" : "Request partnership brief"}
        />

        <div aria-live="polite">
          {state.status === "unconfigured" ? (
            <p role="status" className="text-caption text-body mt-1">
              {state.message}
            </p>
          ) : null}
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-caption text-ember-deep mt-1">
              {state.message}
            </p>
          ) : null}
        </div>
      </form>

      {compact ? null : (
        <p className="text-caption text-muted-foreground mt-4">
          We reply to every qualified enquiry within five business days.
        </p>
      )}
      {/* 업무용 이메일을 받는 폼인데 처리 안내가 한 줄도 없었다. 지금 구현이
          실제로 하는 일(문의 응대용으로만 사용, 외부 공유·메일링 리스트 없음)만
          적는다 — 지키지 못할 약속을 쓰지 않는다. 자세한 내용은 개인정보처리방침
          으로 링크한다. 푸터에도 링크가 있지만, **개인정보를 실제로 입력하는
          자리**에서 바로 닿는 것이 이 링크의 존재 이유다. */}
      <p className="text-caption text-muted-foreground mt-4">
        {compact
          ? "We only use your details to reply. "
          : "We use your details only to respond to this enquiry. We don't share them or add you to a mailing list. "}
        <Link
          href={ROUTES.privacy}
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          How we handle your data
        </Link>
      </p>
    </div>
  );
}
