"use client";

import Link from "next/link";
import { ROUTES } from "@/shared/constants/routes";
import { pillButton } from "@/shared/ui/pill-button";

/**
 * 라우트 단위 에러 UI (CLAUDE.md §16). `reset`을 받아야 하므로 반드시
 * Client Component다.
 *
 * 에러 원문은 화면에 노출하지 않는다 — 방문자가 해외 파트너이고, 스택
 * 메시지는 그들에게 의미가 없을 뿐 아니라 내부 구조를 흘린다. 대신 재시도와
 * 사람에게 닿는 경로(문의)를 준다.
 */
export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
        Something went wrong
      </p>
      <h1 className="text-display-lg sm:text-display-xl mt-3 max-w-2xl">
        This page didn&apos;t load.
      </h1>
      <p className="text-body-lg text-body mt-5 max-w-xl">
        Try again. If it keeps happening, tell us and we&apos;ll look into it.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className={pillButton("primary")}>
          Try again
        </button>
        <Link href={ROUTES.contact} className={pillButton("secondary")}>
          Contact us
        </Link>
      </div>
    </section>
  );
}
