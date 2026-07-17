import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/shared/constants/company";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";
import { STOCK } from "@/shared/constants/assets";
import { blurProps } from "@/shared/lib/image-blur";
import { pillButton } from "@/shared/ui/pill-button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Double N Corporation in Seoul. Master franchise enquiries go through Global Partnership; general and press enquiries reach us by email or phone.",
};

/**
 * Contact — 정보형 페이지다. 문의 폼을 두지 않는다.
 *
 * 이 사이트의 1차 목표는 해외 마스터 프랜차이즈 파트너 문의이고(CLAUDE.md §7),
 * 그 폼은 `/partnership`의 `PartnershipInquiryCard` 하나뿐이다. 여기에 마켓
 * 선택 없는 일반 문의 폼을 하나 더 두면 제출 경로(Supabase 테이블 / 이메일
 * 폴백)와 유입이 둘로 갈라져 핵심 전환 경로가 희석된다. 그래서 이 페이지는
 * "어디로 가야 하는지"를 안내하고 파트너십으로 유도하는 역할만 한다.
 *
 * 연락처 값은 전부 `COMPANY`에서 온다 — 주소·이메일이 푸터/About과 어긋나지
 * 않게 단일 소스를 유지한다.
 */
export default function ContactPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Contact
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl lg:text-display-xxl mt-3 max-w-2xl">
            Talk to the people who run it.
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Double N Corporation is headquartered in Seoul and works with
            partners across time zones. Pick the route below that matches what
            you need. Partnership enquiries move fastest through the form built
            for them.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={ROUTES.partnership} className={pillButton("primary")}>
              Start a partnership enquiry
            </Link>
            <a
              href={`mailto:${COMPANY.email}`}
              className={pillButton("secondary")}
            >
              Email us
            </a>
          </div>
        </Reveal>
      </section>

      {/* 문의 경로 안내 */}
      <section
        aria-labelledby="routes-heading"
        className="bg-muted-softer border-border border-y"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
              Where to start
            </p>
            <h2 id="routes-heading" className="text-display-lg mt-3 max-w-2xl">
              Three ways in.
            </h2>

            <dl className="motion-sequence motion-contact mt-10 grid gap-8 md:grid-cols-3">
              <div>
                <dt className="text-display-sm">Master franchise</dt>
                <dd className="text-body-md text-body mt-2">
                  Opening BYEOKDOL GOPCHANG in your market. The enquiry form
                  asks for the market and the experience you bring, so the first
                  reply can already be about your territory.
                  <Link
                    href={ROUTES.partnership}
                    className="text-foreground text-body-md-strong mt-3 block underline underline-offset-4"
                  >
                    Go to Global partnership
                  </Link>
                </dd>
              </div>

              <div>
                <dt className="text-display-sm">General &amp; press</dt>
                <dd className="text-body-md text-body mt-2">
                  Media requests, supplier proposals, and anything that
                  isn&apos;t a partnership enquiry.
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-foreground text-body-md-strong mt-3 block underline underline-offset-4"
                  >
                    {COMPANY.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-display-sm">By phone</dt>
                <dd className="text-body-md text-body mt-2">
                  Our Korean head office line, during business hours in Seoul
                  (KST, UTC+9).
                  <a
                    href={`tel:${COMPANY.phone.replace(/[^0-9+]/g, "")}`}
                    className="text-foreground text-body-md-strong mt-3 block underline underline-offset-4"
                  >
                    {COMPANY.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </section>

      {/* 본사 정보 */}
      <section
        aria-labelledby="office-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Head office
          </p>
          <h2 id="office-heading" className="text-display-lg mt-3 max-w-2xl">
            Seoul, Republic of Korea.
          </h2>

          {/* 도시 사진이지 본사 건물 사진이 아니다 — 캡션이 그 구분을 한다.
              스톡 사용 규칙은 DESIGN.md "스톡 사진 사용 규칙" 참고 */}
          <figure className="mt-10">
            <div className="motion-photo bg-muted-softer rounded-xl relative aspect-video w-full overflow-hidden">
              <Image
                src={STOCK.seoulSkyline.src}
                alt={STOCK.seoulSkyline.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 1112px, 100vw"
                quality={82}
                {...blurProps(STOCK.seoulSkyline.src)}
              />
            </div>
            <figcaption className="text-body-sm text-body mt-3">
              Songpa-gu, Seoul, the district our head office works from, nine
              hours ahead of UTC.
            </figcaption>
          </figure>

          <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Address
              </dt>
              <dd className="text-body-md mt-2 max-w-xs">
                {COMPANY.addressEn}
              </dd>
            </div>
            <div>
              <dt className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Legal entity
              </dt>
              <dd className="text-body-md mt-2">{COMPANY.legalNameEn}</dd>
            </div>
            <div>
              <dt className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Chief executive
              </dt>
              <dd className="text-body-md mt-2">{COMPANY.ceoEn}</dd>
            </div>
            <div>
              <dt className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                Business registration
              </dt>
              <dd className="text-body-md mt-2">
                {COMPANY.businessRegistrationNo}
              </dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {/* 마감 — 다른 페이지와 같은 검정 밴드 리듬. 간판이 여기 있었는데
          `/brands`의 "The room"과 겹쳐서 뺐다 (DESIGN.md "자산은 한 자리에서만
          쓴다"). 사진 없이 1열 텍스트로 두면 다른 페이지 마감 CTA와도 같은
          모양이 된다 */}
      <section
        aria-labelledby="cta-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              The reason most people write to us
            </p>
            <h2 id="cta-heading" className="text-display-lg mt-3 max-w-2xl">
              Twenty-seven stores in Korea. None has closed.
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
