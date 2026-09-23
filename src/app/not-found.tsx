import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";
import { pillButton } from "@/shared/ui/pill-button";

export const metadata: Metadata = {
  title: "Page not found",
};

/**
 * 404. Next 기본 화면(검정 텍스트 한 줄)은 디자인 시스템 밖이라 방문자가
 * 사이트가 깨진 것으로 읽는다. 다른 페이지와 같은 히어로 리듬으로 맞추고,
 * 막다른 길이 되지 않게 핵심 전환 경로로 보내는 링크를 둔다.
 */
export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
        404
      </p>
      <h1 className="text-display-lg sm:text-display-xl mt-3 max-w-2xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-body-lg text-body mt-5 max-w-xl">
        The link may be out of date. Everything about the company, the brand,
        and the partnership is one click away.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={ROUTES.home} className={pillButton("primary")}>
          Back to home
        </Link>
        <Link href={ROUTES.partnership} className={pillButton("secondary")}>
          Global partnership
        </Link>
      </div>
    </section>
  );
}
