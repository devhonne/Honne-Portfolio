import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/site";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");

  const filters = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => p.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
    return [["All", projects.length], ...[...counts.entries()].sort((a, b) => b[1] - a[1])];
  }, []);

  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
      <header className="pt-6 sm:pt-10">
        <h1 className="font-serif text-5xl leading-none tracking-tight text-ink sm:text-6xl">Projects</h1>
        <p className="mt-3 text-[1.05rem] text-muted">Research and things I&apos;ve built, from microcontrollers to multi-agent systems.</p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {filters.map(([name, count]) => {
          const active = filter === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setFilter(name)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.92rem] font-medium transition-colors ${
                active ? "border-btn bg-btn text-btn-ink" : "border-line-soft bg-surface text-ink-soft hover:border-line"
              }`}
            >
              {name}
              <span className={`rounded-full px-1.5 text-xs ${active ? "bg-btn-ink/20" : "bg-surface-2 text-muted"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-8 grid gap-6">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
