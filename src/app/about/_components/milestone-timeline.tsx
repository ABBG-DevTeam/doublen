import { cn } from "@/shared/lib/utils";

export type Milestone = {
  year: string;
  title: string;
  description: string;
  /**
   * 노드 모양을 가른다. **색만으로 구분하지 않는다** — 채움/테두리 차이와
   * 상태 라벨이 같은 정보를 중복해서 전달한다 (CLAUDE.md §24).
   *
   * planned를 done과 같은 모양으로 그리면 아직 하지 않은 일이 완료된 것처럼
   * 읽힌다. 2027년 신규 브랜드는 "예정"이고 확정이 아니다 (CLAUDE.md §7).
   */
  status: "done" | "current" | "planned";
};

const STATUS_LABEL: Record<Milestone["status"], string> = {
  done: "Done",
  current: "In progress",
  planned: "Scheduled",
};

/**
 * 연혁 레일. 평평한 4열 목록이던 것에 **레일과 노드**를 얹어 "한 점에서
 * 이어진 순서"라는 것이 보이게 한다.
 *
 * 레일을 두 가지로 그린다:
 * - `md` 이상(가로): 래퍼에 붙인 실선 하나가 4개 노드를 관통한다.
 * - 모바일(세로): **항목마다 다음 노드까지만** 잇는다. 래퍼에 세로선 하나를
 *   붙이면 마지막 항목의 본문 끝까지 선이 내려가서 "아직 더 있다"로 읽힌다
 *   (실제로 마지막 노드보다 188px 더 내려갔다).
 *
 * `bg-muted-softer` 밴드 안에서 쓰는 것을 전제로 노드 링 색을 잡았다 — 링이
 * 레일을 끊어 노드가 선 위에 놓인 것처럼 보이게 하는 장치이므로, 배경색이
 * 다른 밴드로 옮기면 `ring-muted-softer`도 함께 바꿔야 한다.
 */
export function MilestoneTimeline({ items }: { items: readonly Milestone[] }) {
  return (
    <div className="motion-timeline relative mt-10">
      {/* 가로 레일 — md 이상에서만. 장식이므로 스크린리더에서 뺀다 */}
      <div
        aria-hidden="true"
        className="motion-rail bg-border absolute inset-x-0 top-2 hidden h-px md:block"
      />

      <ol className="motion-sequence grid gap-10 pl-8 md:grid-cols-4 md:gap-8 md:pl-0">
        {items.map((item, i) => (
          <li key={item.year} className="relative md:pt-8">
            {/* 세로 연결선 — 다음 노드 중심(간격 40px + 8px)까지만 내려간다 */}
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className="motion-rail-vertical bg-border absolute top-2 -bottom-12 -left-6.5 w-px md:hidden"
              />
            )}

            <span
              aria-hidden="true"
              className={cn(
                "rounded-pill ring-muted-softer absolute top-0.5 -left-8 size-3 ring-4 md:left-0",
                item.status === "planned"
                  ? "border-muted-foreground border-2 bg-transparent"
                  : "bg-ember",
              )}
            />
            {/* 진행 중인 단계만 헤일로를 하나 더 두어 "지금 여기"를 표시한다 */}
            {item.status === "current" && (
              <span
                aria-hidden="true"
                className="rounded-pill bg-ember/20 absolute -top-1 -left-9.5 size-6 md:-left-1.5"
              />
            )}

            <div className="flex items-baseline gap-2">
              <span className="text-body-sm-strong text-ember-deep">
                {item.year}
              </span>
              {/* 이 라벨은 장식이 아니라 정보다(done/current/planned를 색 없이
                  전달하는 쪽). 가장 밝은 텍스트 역할인 `text-muted-foreground`가
                  아니라 `text-body`를 쓰는 이유가 그것이다 — 정보를 나르는
                  라벨은 최저 대비선에 두지 않는다 */}
              <span className="text-caption text-body">
                {STATUS_LABEL[item.status]}
              </span>
            </div>
            <p className="text-display-sm mt-2">{item.title}</p>
            <p className="text-body-sm text-body mt-2">{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
