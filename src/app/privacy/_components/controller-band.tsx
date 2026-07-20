import Link from "next/link";
import { COMPANY } from "@/shared/constants/company";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";

/**
 * 관리 주체 마감 밴드. 관리자가 발행한 개인정보처리방침 본문에도, 폴백
 * 본문에도 회사 등록 정보는 없다 — 이 밴드는 A-8 전환과 무관하게 항상
 * 표시되는 사실 정보다(개인정보 페이지에 영업 CTA를 넣지 않는다).
 */
export function ControllerBand() {
  return (
    <section
      aria-labelledby="controller-heading"
      className="bg-primary text-primary-foreground"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="text-caption tracking-eyebrow uppercase text-white/50">
            Who is responsible
          </p>
          <h2
            id="controller-heading"
            className="text-display-lg mt-3 max-w-2xl"
          >
            {COMPANY.legalNameEn}
          </h2>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-caption tracking-eyebrow uppercase text-white/50">
                Address
              </dt>
              <dd className="text-body-md mt-2 max-w-xs">
                {COMPANY.addressEn}
              </dd>
            </div>
            <div>
              <dt className="text-caption tracking-eyebrow uppercase text-white/50">
                Data enquiries
              </dt>
              <dd className="text-body-md mt-2">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  {COMPANY.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-caption tracking-eyebrow uppercase text-white/50">
                Chief executive
              </dt>
              <dd className="text-body-md mt-2">{COMPANY.ceoEn}</dd>
            </div>
            <div>
              <dt className="text-caption tracking-eyebrow uppercase text-white/50">
                Business registration
              </dt>
              <dd className="text-body-md mt-2">
                {COMPANY.businessRegistrationNo}
              </dd>
            </div>
          </dl>

          <p className="text-body-sm mt-10 text-white/70">
            Questions about this page, or about an enquiry you sent us? Write to
            us at the address above, or start from our{" "}
            <Link
              href={ROUTES.contact}
              className="underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              contact page
            </Link>
            .
          </p>
        </div>
      </Reveal>
    </section>
  );
}
