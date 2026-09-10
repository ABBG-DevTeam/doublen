import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import { getPublishedAnnouncements } from "@/features/news/api/queries";
import { Reveal } from "@/shared/components/reveal";

export const metadata: Metadata = {
  title: "News",
  description:
    "Announcements from Double N Corporation: new stores, new brands, and updates on the global partnership program.",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * News — A-3. 상세 페이지는 없다(`slug`를 SQL에 넣지 않은 이유는 0002
 * 마이그레이션 주석 참고) — 그래서 이 목록 페이지가 전체 본문까지 보여주는
 * 유일한 화면이다. 관리자가 저장한 `body_html`은 `.rich-text`로 렌더한다
 * (DESIGN.md "Rich text").
 *
 * 조회는 발행 실패·미설정 시 throw하지 않고 빈 배열을 준다(A-2) — 이
 * 페이지의 "콘텐츠가 없다" 상태와 "DB 에러" 상태를 구분하지 않는다.
 * 사이트 전체가 죽는 것보다 낫다.
 */
export default async function NewsPage() {
  const announcements = await getPublishedAnnouncements();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            News
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl mt-3 max-w-2xl">
            What is happening at Double N Corporation.
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Store openings, new brands, and updates on the global partnership
            program, posted as they happen.
          </p>
        </Reveal>
      </section>

      <section
        aria-label="Announcements"
        className="mx-auto max-w-6xl px-5 pb-16 md:pb-24"
      >
        {announcements.length === 0 ? (
          <Reveal>
            <p className="text-body-md text-body">
              No announcements yet. Check back soon.
            </p>
          </Reveal>
        ) : (
          <ul className="divide-border divide-y">
            {announcements.map((announcement) => (
              <Reveal
                key={announcement.id}
                as="li"
                variant="left"
                className="motion-news py-10 first:pt-0"
              >
                <p className="text-caption text-muted-foreground">
                  {dateFormatter.format(new Date(announcement.publishedAt))}
                </p>
                <h2 className="text-display-sm mt-2">{announcement.title}</h2>
                {announcement.excerpt && (
                  <p className="text-body-lg text-body mt-3">
                    {announcement.excerpt}
                  </p>
                )}
                <div
                  className="rich-text mt-4 max-w-none"
                  // 관리자 리포가 저장 시점에 sanitize-html을 통과시킨
                  // HTML만 이 컬럼에 들어온다(CLAUDE.md §16의 신뢰 경계) —
                  // 여기서 다시 sanitize하지 않는 이유도 같은 문서에 있다.
                  dangerouslySetInnerHTML={{
                    __html: announcement.bodyHtml,
                  }}
                />
              </Reveal>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
