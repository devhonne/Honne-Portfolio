import {
  Atom, BookOpenText, Bot, Bug, CalendarHeart, ChartNoAxesCombined, DatabaseZap, FileCheck2,
  Lock, Route, ScanLine, Sparkles,
} from "lucide-react";
import { SiGithub } from "react-icons/si";

const icons = { Atom, BookOpenText, Bot, Bug, CalendarHeart, ChartNoAxesCombined, DatabaseZap, FileCheck2, Route, ScanLine };

function Cover({ project }) {
  const Icon = icons[project.icon] ?? Sparkles;
  const [from, to] = project.cover;
  return (
    <div
      className="relative flex h-full min-h-44 items-center justify-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      aria-hidden="true"
    >
      {/* soft stars */}
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
        {[[30, 30], [80, 140], [140, 22], [210, 60], [270, 130], [300, 30], [60, 90], [240, 160]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 ? 1 : 1.6} fill="#fff" className="cover-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
      </svg>
      <div className="relative flex flex-col items-center gap-3 px-6 text-center text-white">
        <Icon size={30} strokeWidth={1.5} className="opacity-90" />
        <span className="font-serif text-[1.65rem] leading-tight italic">{project.title}</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className="dashed-box group grid overflow-hidden bg-surface/60 transition-shadow hover:shadow-[var(--shadow)] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="m-3 overflow-hidden rounded-[14px] sm:mr-0">
        <div className="h-full transition-transform duration-500 group-hover:scale-[1.03]">
          <Cover project={project} />
        </div>
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <h3 className="font-serif text-[1.65rem] leading-tight text-ink">{project.title}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{project.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[0.82rem] text-muted">{project.stack.join(" · ")}</p>
        <div className="mt-auto pt-5">
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noreferrer" className="btn-dark !px-4 !py-2 !text-sm">
              <SiGithub size={15} /> View code
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-line-soft px-4 py-2 text-sm text-muted">
              <Lock size={14} /> Private research repo
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
