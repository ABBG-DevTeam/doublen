import { CountUp } from "@/shared/components/count-up";
import { KEY_STATS } from "@/shared/constants/company";
import { cn } from "@/shared/lib/utils";

/** "0%" → { numeric: 0, suffix: "%" }, "22" → { numeric: 22, suffix: "" } */
function parseStatValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  return match
    ? { numeric: Number(match[1]), suffix: match[2] }
    : { numeric: null, suffix: "" };
}

/**
 * DESIGN.md stat-band — 검정 밴드에 실적 수치를 싣는다. 원본의 밴드 리듬
 * (흰 → 검정 → 흰)에서 검정 구간을 담당하는 컴포넌트다.
 *
 * emphasis가 켜진 항목(0% closure)만 ember로 강조한다. ember는 CTA에 쓰지
 * 않고 수치 강조에만 쓴다는 규칙을 지키는 자리다.
 */
export function StatBand() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-caption tracking-eyebrow text-white/50 uppercase">
          Track record
        </p>
        <h2 id="stats-heading" className="text-display-lg mt-3 max-w-2xl">
          Every store we opened is still open.
        </h2>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {KEY_STATS.map((stat) => {
            const { numeric, suffix } = parseStatValue(stat.value);
            return (
              <div key={stat.label}>
                <dd
                  className={cn(
                    "text-display-xl md:text-display-xxl",
                    stat.emphasis ? "text-ember" : "text-primary-foreground",
                  )}
                >
                  {stat.countUp && numeric !== null ? (
                    <CountUp value={numeric} suffix={suffix} />
                  ) : (
                    stat.value
                  )}
                </dd>
                <dt className="text-body-md-strong mt-2">{stat.label}</dt>
                <p className="text-body-sm mt-1 text-white/50">{stat.note}</p>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
