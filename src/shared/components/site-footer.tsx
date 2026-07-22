import Link from "next/link";
import { COMPANY } from "@/shared/constants/company";
import { LogoMark } from "@/shared/components/logo-mark";
import { NAV_ITEMS, ROUTES } from "@/shared/constants/routes";

/**
 * DESIGN.md: 원본의 밴드 리듬(흰 → 검정 → 흰 → 검정 footer)을 계승해
 * footer를 검정 밴드로 마감한다. 법인 정보는 영문으로 표기한다.
 */
export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-display-sm flex items-center gap-2">
              <LogoMark size={28} variant="onDark" />
              {COMPANY.nameEn}
            </p>
            <p className="text-body-md mt-3 text-white/70">
              Korean F&amp;B franchise brands, built to travel.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-md text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Contact는 헤더에서 CTA로만 노출되므로 풋터 링크 목록에 따로 넣는다.
                  FAQ는 NAV_ITEMS에 이미 있어 위 map이 자동으로 포함한다 */}
              <li>
                <Link
                  href={ROUTES.contact}
                  className="text-body-md text-white/70 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <address className="text-body-sm space-y-2 text-white/70 not-italic">
            <p className="max-w-xs">{COMPANY.addressEn}</p>
            <p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="transition-colors hover:text-white"
              >
                {COMPANY.email}
              </a>
            </p>
            <p>{COMPANY.phone}</p>
          </address>
        </div>

        <div className="text-caption mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-white/50 md:flex-row md:justify-between">
          <p>
            {COMPANY.legalNameEn} · CEO {COMPANY.ceoEn} · Business registration
            no. {COMPANY.businessRegistrationNo} ·{" "}
            <Link
              href={ROUTES.privacy}
              className="underline underline-offset-4 transition-colors hover:text-white"
            >
              Privacy
            </Link>
          </p>
          <p>
            © {COMPANY.foundedYear}–{new Date().getFullYear()} {COMPANY.nameEn}.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
