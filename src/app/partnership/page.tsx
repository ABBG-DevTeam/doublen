import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import { PartnershipInquiryCard } from "@/shared/components/partnership-inquiry-card";
import { MARKETS } from "@/shared/constants/company";
import { Reveal } from "@/shared/components/reveal";

export const metadata: Metadata = {
  title: "Global Partnership",
  description:
    "Become a master franchise partner for BYEOKDOL GOPCHANG. 27 stores, zero closures, and a support system built to travel.",
};

/**
 * DESIGN.md 컴포넌트 우선순위 #1 — 이 사이트의 핵심 전환 경로.
 * 히어로에 시그니처 문의 카드를 다시 얹고, 그 아래에서 근거를 쌓는다.
 *
 * "지원 시스템" 섹션은 기존 벽돌곱창 사이트의 6개 POINT 섹션(1:1 매출관리,
 * 교육 시스템, SV 밀착관리, 메뉴개발, 상생, 레트로 인테리어)을 영문으로
 * 옮긴 것이다 — 사업계획서에 없는 내용을 지어내지 않았다.
 */
export default function PartnershipPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Global partnership
              </p>
              <MotionHeading className="text-display-lg sm:text-display-xl mt-3 max-w-xl">
                We built the brand. You build the market.
              </MotionHeading>
              <p className="text-body-lg text-body mt-5 max-w-lg">
                BYEOKDOL GOPCHANG has never closed a store in Korea. A master
                franchise partnership gives you the recipes, the training
                system, and the operating playbook that made that possible,
                adapted for your market.
              </p>
            </div>

            <Reveal immediate variant="right" delayMs={120}>
              <PartnershipInquiryCard />
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* 지원 시스템 — 원본 사이트 6개 POINT를 영문으로 옮김 */}
      <section
        aria-labelledby="support-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              What partners get
            </p>
            <h2 id="support-heading" className="text-display-lg mt-3 max-w-2xl">
              The same system behind twenty-seven stores, none closed.
            </h2>

            <dl className="motion-sequence motion-panels mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SUPPORT_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <dt className="text-display-sm">{pillar.title}</dt>
                  <dd className="text-body-md text-body mt-2">
                    {pillar.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* 진행 절차 */}
      <section
        aria-labelledby="process-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            How it works
          </p>
          <h2 id="process-heading" className="text-display-lg mt-3 max-w-2xl">
            From enquiry to opening day.
          </h2>

          <ol className="motion-sequence motion-steps mt-10 grid gap-8 md:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="text-ember-deep text-body-sm-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-display-sm mt-2">{step.title}</p>
                <p className="text-body-sm text-body mt-2">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* 진출 현황 — 지도(`WorldMap`)는 홈에만 둔다. 두 페이지가 같은 지도를
          렌더해 범례까지 통째로 겹쳤다. 이 페이지 방문자는 위 폼의 market
          select로 권역을 고르므로 지도 없이도 정보가 모자라지 않고, "어디까지
          왔나"라는 스토리텔링은 홈이 맡는 편이 맞다. 여기서는 사실만 카드로
          남기고 지도는 홈으로 링크한다 */}
      <section
        aria-labelledby="markets-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              Where we are
            </p>
            <h2 id="markets-heading" className="text-display-lg mt-3 max-w-2xl">
              Korea is running. Vietnam is in discussion.
            </h2>
            <p className="text-body-lg mt-5 max-w-xl text-white/70">
              Every other region in the form above is open. Pick yours and we
              will tell you what the territory looks like from our side.
            </p>

            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {MARKETS.map((market) => (
                <li
                  key={market.country}
                  className="border-border rounded-xl bg-black-elevated flex items-baseline justify-between gap-4 border border-white/10 px-6 py-5"
                >
                  <div>
                    <p className="text-display-sm">{market.country}</p>
                    <p className="text-body-sm mt-1 text-white/70">
                      {market.detail}
                    </p>
                  </div>
                  <span
                    className={
                      market.status === "expanding"
                        ? "bg-ember-soft text-ember-deep text-caption rounded-pill px-3 py-1.5 font-medium"
                        : "text-caption rounded-pill bg-white/15 px-3 py-1.5 font-medium text-white"
                    }
                  >
                    {market.status === "expanding"
                      ? "Now expanding"
                      : "Operating"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}

const SUPPORT_PILLARS = [
  {
    title: "Sales oversight",
    description:
      "Store-by-store sales tracking, so underperformance shows up within weeks of it starting.",
  },
  {
    title: "Structured training",
    description:
      "Your operators run the same staged program our Korean operators do, finishing before the doors open.",
  },
  {
    title: "Dedicated supervisors",
    description:
      "Field supervisors visit in person, the same way they do in Korea.",
  },
  {
    title: "Ongoing menu development",
    description:
      "The menu keeps evolving in Korea, and updates travel to every store on the system.",
  },
  {
    title: "Shared growth model",
    description:
      "We do not take a fee for opening a store we do not believe will survive.",
  },
  {
    title: "A distinct interior concept",
    description:
      "A 1990s Seoul retro aesthetic that gives every location a consistent, recognizable identity.",
  },
] as const;

const PROCESS_STEPS = [
  {
    title: "Enquiry",
    description: "Tell us your target market and background in F&B.",
  },
  {
    title: "Discovery call",
    description: "We walk through the brand, the system, and the terms.",
  },
  {
    title: "Market agreement",
    description: "We agree on territory, timeline, and store targets.",
  },
  {
    title: "Store opening",
    description: "Training, supply chain, and launch support, on site.",
  },
] as const;
