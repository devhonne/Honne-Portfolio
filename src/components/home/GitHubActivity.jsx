import activity from "../../data/github-activity.json";
import { profile } from "../../data/site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthLabels(weeks) {
  const labels = [];
  let last = -1;
  weeks.forEach((week, col) => {
    const m = new Date(week[0][0]).getUTCMonth();
    if (m !== last) {
      if (col < weeks.length - 2) labels.push({ col, label: MONTHS[m] });
      last = m;
    }
  });
  return labels;
}

export default function GitHubActivity() {
  const { weeks, total } = activity;
  const labels = monthLabels(weeks);

  return (
    <div className="dashed-box p-5 sm:p-7">
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[640px]">
          <div className="relative mb-2 h-4 text-xs text-muted">
            {labels.map((l) => (
              <span key={`${l.col}-${l.label}`} className="absolute" style={{ left: `${(l.col / weeks.length) * 100}%` }}>
                {l.label}
              </span>
            ))}
          </div>
          <div
            className="grid gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            role="img"
            aria-label={`${total} GitHub contributions in the last year`}
          >
            {weeks.map((week, col) => (
              <div key={col} className="grid grid-rows-7 gap-[3px]">
                {week.map(([date, count, level]) => (
                  <span
                    key={date}
                    title={`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
                    className="aspect-square rounded-[3px]"
                    style={{ background: `var(--heat-${level})` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-accent">
          {total} contributions in the last year
        </a>
        <span className="flex items-center gap-1.5">
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: `var(--heat-${l})` }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
