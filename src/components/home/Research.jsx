import { Award, FileText } from "lucide-react";
import { research } from "../../data/site";

export default function Research() {
  const { paper, patent } = research;
  return (
    <div className="dashed-box overflow-hidden bg-accent-soft/60">
      <article className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <span className="chip bg-surface">
            <FileText size={14} className="text-accent" /> Research paper
          </span>
          <span>{paper.venue}</span>
          <span aria-hidden="true">·</span>
          <span>{paper.date}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-ink-soft">{paper.role}</span>
        </div>
        <h3 className="mt-3 font-serif text-2xl leading-tight text-ink sm:text-[1.75rem]">{paper.title}</h3>
        <ul className="mt-4 space-y-2 text-[0.97rem] leading-relaxed text-ink-soft">
          {paper.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </article>

      <div className="mx-6 border-t border-dashed border-line sm:mx-8" />

      <article className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <span className="chip bg-surface">
            <Award size={14} className="text-accent" /> {patent.status}
          </span>
          <h3 className="mt-3 font-serif text-2xl leading-tight text-ink">{patent.title}</h3>
          <p className="mt-1.5 text-[0.97rem] text-ink-soft">{patent.summary}</p>
        </div>
        <div className="shrink-0 rounded-2xl border border-line-soft bg-surface px-5 py-3 text-center shadow-[var(--shadow)]">
          <p className="text-xs tracking-wide text-muted uppercase">Publication No.</p>
          <p className="mt-0.5 font-mono text-[0.95rem] font-semibold text-ink">{patent.number}</p>
        </div>
      </article>
    </div>
  );
}
