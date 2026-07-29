import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import Link from "next/link";
import { StoreTally } from "@/shared/components/store-tally";
import { COMPANY } from "@/shared/constants/company";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";
import { pillButton } from "@/shared/ui/pill-button";
import {
  MilestoneTimeline,
  type Milestone,
} from "./_components/milestone-timeline";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Double N Corporation builds and operates Korean F&B franchise brands. Founded in 2021, 27 stores, zero closures. See the numbers and the story behind them.",
};

/**
 * About — DESIGN.md 밴드 리듬(흰 히어로 → 검정 stat-band → 흰 철학 → 옅은 회색
 * 연혁 → 검정 회사정보/CTA)을 따른다. StatBand는 홈과 동일한 컴포넌트를
 * 재사용해 "Track record" 수치를 반복하지 않고 한 곳에서만 정의한다.
 *
 * 사업계획서(../double-n-ref/)의 AI 상권분석 SaaS 내용은 별개 사업 라인이라
 * 옮기지 않았다 — 이 사이트에 쓴 것은 매장 수·폐업률·연혁 등 공개 가능한
 * 실적/브랜드 스토리 수준뿐이다 (CLAUDE.md §7).
 */
export default function AboutPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            About us
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl lg:text-display-xxl mt-3 max-w-2xl">
            We prove it in Korea before we take it anywhere else.
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Double N Corporation builds and operates Korean F&amp;B franchise
            brands. We measure ourselves by a number most franchisors won&apos;t
            publish: how many of our stores have closed.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={ROUTES.partnership} className={pillButton("primary")}>
              Global partnership
            </Link>
            <Link href={ROUTES.brands} className={pillButton("secondary")}>
              Our brands
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 증거 섹션 — 매장 사진은 홈 스트립에서만 쓰기로 해서(DESIGN.md
          "자산은 한 자리에서만 쓴다") 여기는 `StoreTally` 그래픽이 받는다.
          "폐업 0"을 사진으로는 보여줄 수 없다는 점에서 오히려 제자리다 */}
      <section
        aria-labelledby="proof-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Where the number comes from
              </p>
              <h2 id="proof-heading" className="text-display-lg mt-3">
                Twenty-seven storefronts, one system.
              </h2>
              <p className="text-body-md text-body mt-5 max-w-md">
                Every store we have opened runs on one set of recipes, one
                training program, and one supervision schedule. That repetition
                is why the closure rate is what it is.
              </p>
            </div>

            <StoreTally />
          </div>
        </Reveal>
      </section>

      {/* 연혁 */}
      <section
        aria-labelledby="timeline-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              Milestones
            </p>
            <h2
              id="timeline-heading"
              className="text-display-lg mt-3 max-w-2xl"
            >
              From one store to a system built to travel.
            </h2>
            {/* 삭제한 "성장 철학" 섹션의 요지를 여기 한 줄로 옮겼다. 철학
                3개(선증명 후확장 / 실패에서 이익 안 냄 / 한 브랜드 집중)는
                `/system`과 `/brands`가 각각 더 깊게 다루고 있어 세 페이지가
                같은 말을 하고 있었다 (DESIGN.md "주장은 한 페이지가 소유한다").
                연혁은 그 순서를 실제로 보여주는 자리라 제자리다 */}
            <p className="text-body-lg text-body mt-5 max-w-xl">
              We have never skipped a step in that order, and the closure rate
              is the only proof of it we can offer.
            </p>

            <MilestoneTimeline items={TIMELINE} />
          </div>
        </Reveal>
      </section>

      {/* 회사 정보 + 마감 CTA — 검정 밴드로 풋터 직전을 마감한다
          (파트너십 페이지의 진출 현황 밴드와 동일한 리듬) */}
      <section
        aria-labelledby="company-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              Company
            </p>
            <h2 id="company-heading" className="text-display-lg mt-3 max-w-2xl">
              Every number here is checkable.
            </h2>

            <dl className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <dt className="text-body-sm text-white/50">Legal name</dt>
                <dd className="text-body-md-strong mt-1">
                  {COMPANY.legalNameEn}
                </dd>
              </div>
              <div>
                <dt className="text-body-sm text-white/50">Founded</dt>
                <dd className="text-body-md-strong mt-1">
                  {COMPANY.foundedYear}, Seoul
                </dd>
              </div>
              <div>
                <dt className="text-body-sm text-white/50">CEO</dt>
                <dd className="text-body-md-strong mt-1">{COMPANY.ceoEn}</dd>
              </div>
              <div>
                <dt className="text-body-sm text-white/50">Headquarters</dt>
                <dd className="text-body-md-strong mt-1">
                  {COMPANY.addressEn}
                </dd>
              </div>
            </dl>

            <Link
              href={ROUTES.partnership}
              className={pillButton("onDark", "mt-10")}
            >
              Become a partner
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/**
 * `status`는 노드 모양을 가른다. 2027년 신규 브랜드는 **예정**이지 확정이
 * 아니므로 완료 단계와 같은 모양으로 그리지 않는다 (CLAUDE.md §7).
 */
const TIMELINE: readonly Milestone[] = [
  {
    year: "2021",
    title: "Founded in Seoul",
    description:
      "Double N Corporation is registered and opens the first BYEOKDOL GOPCHANG store.",
    status: "done",
  },
  {
    year: "2026",
    title: "27 stores, zero closures",
    description:
      "The system scales across Korea without a single store closing.",
    status: "done",
  },
  {
    year: "Now",
    title: "Expanding beyond Korea",
    description:
      "In discussion with a master franchise partner to bring the brand to Vietnam.",
    status: "current",
  },
  {
    year: "2027",
    title: "A second concept",
    description:
      "A new brand, built on the same playbook, is scheduled to launch.",
    status: "planned",
  },
];
