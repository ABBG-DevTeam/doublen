import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";
import { STOCK } from "@/shared/constants/assets";
import { blurProps } from "@/shared/lib/image-blur";
import { pillButton } from "@/shared/ui/pill-button";

export const metadata: Metadata = {
  title: "Our system",
  description:
    "Twenty-seven stores, zero closures. See how BYEOKDOL GOPCHANG picks locations, trains operators, and keeps the menu moving.",
};

/**
 * System — Partnership 페이지의 "What partners get"(혜택 6개, 짧은 요약)과
 * 겹치지 않게, 같은 주제를 더 깊게 서술한다. Partnership = 파트너가 받는 것,
 * System = 회사가 실제로 어떻게 운영하는지(방법론) — Brands가 Home의 브랜드
 * 카드를 심화한 것과 같은 관계다.
 *
 * 사업계획서(../double-n-ref/)의 "AI 상권분석" 언급은 옮기지 않았다 — 그건
 * 별개의 정부지원사업(SaaS 스타트업) 신청 내용이고, 아직 자동화 이전 단계라고
 * 문서 스스로 밝히고 있다("수작업 분석으로 폐업률 0%를 달성"). 여기 쓴 입지
 * 선정 원칙은 그 수작업 노하우를 AI/SaaS 언급 없이 브랜드 스토리 수준으로
 * 옮긴 것이다 (CLAUDE.md §7).
 */
export default function SystemPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Our system
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl lg:text-display-xxl mt-3 max-w-2xl">
            The same playbook, twenty-seven times.
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Twenty-seven stores have opened in Korea and none has closed. Behind
            that are three things we repeat every time: how we pick a site, how
            we train the operator, and how we supervise the store afterwards.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={ROUTES.partnership} className={pillButton("primary")}>
              Global partnership
            </Link>
            <Link href={ROUTES.about} className={pillButton("secondary")}>
              See the numbers
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 입지 선정 */}
      <section
        aria-labelledby="location-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal variant="left">
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            How we expand
          </p>
          <h2 id="location-heading" className="text-display-lg mt-3 max-w-2xl">
            We don&apos;t franchise everywhere. We franchise where the numbers
            work.
          </h2>

          <div className="mt-10 grid items-start gap-10 md:grid-cols-2 md:gap-14">
            <p className="text-body-md text-body max-w-md">
              Before a lease is signed, we check the same three things, in the
              same order. Twenty-seven stores were picked this way. None has
              closed.
            </p>

            {/* 산문에 묻혀 있던 판단 기준을 번호 매긴 순서로 꺼낸다 —
                내용은 그대로이고 읽는 순서만 눈에 보이게 만든 것이다.
                오른쪽 열은 원래 매장 사진이었다. 사진을 홈 스트립 한 자리로
                모으면서(DESIGN.md "자산은 한 자리에서만 쓴다") 목록을 이쪽으로
                옮겨 두 열이 다 차게 했다 */}
            <ol className="motion-sequence motion-steps border-border border-t">
              {SITE_CRITERIA.map((criterion, i) => (
                <li
                  key={criterion.title}
                  className="border-border flex gap-5 border-b py-5"
                >
                  <span className="text-ember-deep text-body-sm-strong pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-body-md-strong">{criterion.title}</p>
                    <p className="text-body-sm text-body mt-1">
                      {criterion.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* 트레이닝 + 슈퍼바이징 */}
      <section
        aria-labelledby="operations-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              How we operate
            </p>
            <h2
              id="operations-heading"
              className="text-display-lg mt-3 max-w-2xl"
            >
              Before it opens, and every day after.
            </h2>

            <dl className="motion-sequence motion-steps mt-10 grid gap-8 md:grid-cols-2">
              {OPERATIONS.map((item, i) => (
                <div key={item.title} className="border-border border-t pt-6">
                  <span className="text-ember-deep text-body-sm-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <dt className="text-display-sm mt-2">{item.title}</dt>
                  <dd className="text-body-md text-body mt-2 max-w-md">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* 메뉴 + 상생 */}
      <section
        aria-labelledby="growth-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            How we grow
          </p>
          <h2 id="growth-heading" className="text-display-lg mt-3 max-w-2xl">
            The system keeps developing after a store opens.
          </h2>

          <dl className="motion-sequence motion-steps mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
            {GROWTH.map((item) => (
              <div key={item.title} className="border-border border-t pt-6">
                <dt className="text-display-sm">{item.title}</dt>
                <dd className="text-body-md text-body mt-2 max-w-md">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* 마감 — 검정 밴드로 풋터 직전을 마감한다 (다른 페이지와 동일한 리듬).
          오른쪽에만 숯불 텍스처를 깐다. 규칙과 실측 대비값은 DESIGN.md
          "텍스처 밴드" 참고 — 텍스트가 놓이는 왼쪽은 순수 검정으로 남는다 */}
      <section
        aria-labelledby="cta-heading"
        className="bg-primary text-primary-foreground relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="texture-fade-right pointer-events-none absolute inset-0 hidden opacity-35 md:block"
        >
          <Image
            src={STOCK.charcoal.src}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            quality={82}
            {...blurProps(STOCK.charcoal.src)}
          />
        </div>

        <Reveal>
          <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              Ready when you are
            </p>
            <h2 id="cta-heading" className="text-display-lg mt-3 max-w-2xl">
              Bring this system to your market.
            </h2>

            <Link
              href={ROUTES.partnership}
              className={pillButton("onDark", "mt-8")}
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
 * 기존 산문("who is actually moving through the block after dinner, how close
 * it is to where a second round happens, and whether the rent a space like it
 * can sustain")을 그대로 쪼갠 것이다. 사업계획서에 없는 기준을 새로 만들지
 * 않았다 (CLAUDE.md §7).
 */
const SITE_CRITERIA = [
  {
    title: "Who is on the block after dinner",
    description:
      "We count who is on the street late in the evening, when a gopchang restaurant fills up. Daytime footfall says little about that.",
  },
  {
    title: "How close the second round is",
    description:
      "Korean nights move between venues. A site that sits on that path fills tables the rest of the street doesn't get.",
  },
  {
    title: "What rent the space can carry",
    description:
      "The site has to work at the rent it costs, on revenue we can already evidence. This is where most candidate sites are dropped.",
  },
] as const;

const OPERATIONS = [
  {
    title: "Before a store opens",
    description:
      "Every operator goes through the same staged program before the doors open to the public: recipes and prep, then service, then a supervised trial run.",
  },
  {
    title: "After it opens",
    description:
      "Field supervisors visit stores directly, so problems get caught by someone standing in the room while there is still time to fix them.",
  },
] as const;

const GROWTH = [
  {
    title: "The menu doesn't stay still",
    description:
      "R&D keeps running in Korea. A new side dish or a reworked marinade rolls out to every store on the system, including the ones that opened first.",
  },
  {
    title: "We don't profit from a store that fails",
    description:
      "Headquarters and franchisees grow together. When a store struggles we work on it with the operator instead of moving on to the next opening.",
  },
] as const;
