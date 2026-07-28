import { MotionHeading } from "@/shared/components/motion-heading";
import Image from "next/image";
import Link from "next/link";
import { PartnershipInquiryCard } from "@/shared/components/partnership-inquiry-card";
import { StatBand } from "@/shared/components/stat-band";
import { ASSETS, STORE_ALT } from "@/shared/constants/assets";
import { MARKETS } from "@/shared/constants/company";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";
import { WorldMap } from "@/shared/components/world-map";
import { blurProps } from "@/shared/lib/image-blur";
import { pillButton } from "@/shared/ui/pill-button";

/**
 * 홈 — DESIGN.md의 밴드 리듬(흰 히어로 → 검정 stat-band → 흰 브랜드/시스템
 * → 검정 footer)을 따른다.
 *
 * 이 디자인 시스템은 무채색 베이스가 색을 전부 사진에 양보하는 구조라 사진
 * 해상도가 곧 인상이다. 프레임 비율은 자산마다 다르게 잡았다 — 근거는
 * DESIGN.md "이미지 화질의 남은 상한"과 각 프레임의 주석에 있다.
 */
export default function Home() {
  return (
    <>
      {/* 히어로 — 좌: 헤드라인, 우: 시그니처 문의 카드 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
          <Reveal immediate>
            <MotionHeading className="text-display-lg sm:text-display-xl lg:text-display-xxl max-w-xl">
              Korean F&amp;B brands, built to travel.
            </MotionHeading>
            <p className="text-body-lg text-body mt-5 max-w-lg">
              We build restaurant brands in Korea, prove them store by store,
              then hand partners a system that has never closed a location.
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

          <Reveal immediate variant="right" delayMs={140}>
            <PartnershipInquiryCard compact />
          </Reveal>
        </div>
      </section>

      {/* 에디토리얼 이미지 — 원본의 일러스트 자리를 실제 매장 사진이 대체한다.
          원본 해상도가 493x249라 히어로 풀블리드로는 부족해 4열 스트립으로 쓴다. */}
      <section
        aria-label="Our stores"
        className="mx-auto max-w-6xl px-5 pb-14 md:pb-20"
      >
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {ASSETS.stores.map((src, i) => (
            <Reveal
              as="li"
              variant="shutter"
              key={src}
              delayMs={i * 80}
              className="rounded-xl group overflow-hidden"
            >
              <Image
                src={src}
                alt={STORE_ALT[src]}
                width={493}
                height={249}
                className="photo-zoom h-full w-full object-cover"
                sizes="(min-width: 768px) 25vw, 50vw"
                quality={82}
                {...blurProps(src)}
              />
            </Reveal>
          ))}
        </ul>
      </section>

      <StatBand />

      {/* 브랜드 — 현재 벽돌곱창 1개. 배열 구조라 브랜드가 늘면 카드만 추가된다 */}
      <section
        aria-labelledby="brands-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal variant="left">
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Our brands
          </p>
          <h2 id="brands-heading" className="text-display-lg mt-3 max-w-2xl">
            One brand, proven 27 times over.
          </h2>
          {/* 점선 "More brands in development" 카드를 없애고 이 한 줄로 옮겼다.
              브랜드가 1개인 것은 사실이므로 2열 그리드의 빈 오른쪽 자리를
              점선으로 채우면 "아직 없다"를 디자인으로 광고하게 된다. 내용
              (특허 13건, 2027년 2번째 컨셉)은 버리지 않고 여기서 살린다. */}
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Thirteen patents and trademarks are registered in Korea, and a
            second concept is scheduled to launch in 2027.
          </p>

          {/* 브랜드가 1개라 카드를 2장 늘어놓을 수 없다. 그렇다고 한 장을
              왼쪽에만 두면 오른쪽 절반이 통째로 빈다. 사진 1열 + 설명 1열로
              한 브랜드가 행 전체를 쓰게 했다 (`/about`·`/system`의 증거
              섹션과 같은 패턴).

              프레임이 정사각인 이유: 원본이 646×963(2:3 세로)이라 4:3 가로
              프레임에서는 좌우가 절반 넘게 빈다(DESIGN.md 결정 로그
              2026-09-07). 4:5까지 세우면 여백은 사라지지만 렌더 폭이 421px로
              커져 밀도가 0.77x로 떨어진다. 정사각이 그 사이다 — 여백 31%,
              밀도 약 0.97x. */}
          <article className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div className="motion-photo bg-muted-softer rounded-xl relative aspect-square w-full overflow-hidden">
              <Image
                src={ASSETS.dishHero}
                alt="A cast-iron pan of grilled gopchang, beef and pork belly with chives"
                fill
                className="object-contain object-bottom-right pt-8 pl-8"
                sizes="(min-width: 768px) 46vw, 100vw"
                quality={82}
                priority
              />
            </div>
            <div>
              <h3 className="text-display-md">BYEOKDOL GOPCHANG</h3>
              <p className="text-body-md text-body mt-3 max-w-md">
                Korean-style grilled beef intestine, cooked over charcoal in a
                room built to feel like 1990s Seoul. Twenty-seven stores have
                opened and none have closed.
              </p>
              <Link
                href={ROUTES.brands}
                className="text-foreground text-body-md-strong mt-5 inline-block underline underline-offset-4"
              >
                About the brand
              </Link>
            </div>
          </article>
        </Reveal>
      </section>

      {/* 진출 현황 — 확정 전이므로 Vietnam은 "Now expanding" 톤 유지.
          지도가 주장하는 범위는 `WorldMap`의 주석과 범례를 따른다. */}
      <section
        aria-labelledby="markets-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              Global reach
            </p>
            <h2 id="markets-heading" className="text-display-lg mt-3 max-w-2xl">
              Now expanding beyond Korea.
            </h2>
            <p className="text-body-lg mt-5 max-w-xl text-white/70">
              Twenty-seven stores in Korea are the proof. The next map is drawn
              with partners who know their own market.
            </p>

            <WorldMap />

            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {MARKETS.map((market) => (
                <li
                  key={market.country}
                  className="rounded-xl bg-black-elevated flex items-baseline justify-between gap-4 border border-white/10 px-6 py-5"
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
