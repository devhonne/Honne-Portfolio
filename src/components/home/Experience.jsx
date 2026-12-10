import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experience } from "../../data/site";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <div className="dashed-box divide-y divide-line-soft overflow-hidden">
      {experience.map((e, i) => {
        const isOpen = open === i;
        const panelId = `exp-panel-${i}`;
        return (
          <div key={e.role}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-2/70 sm:items-center sm:px-6"
            >
              <span>
                <span className="block text-[1.1rem] font-semibold text-ink">{e.org}</span>
                <span className="mt-0.5 block text-[0.95rem] text-muted">{e.role}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2 pt-1 text-[0.9rem] text-muted sm:pt-0">
                <span className="hidden sm:inline">{e.period}</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 sm:px-6">
                    <p className="mb-3 text-sm text-muted sm:hidden">{e.period}</p>
                    <ul className="space-y-2 text-[0.96rem] leading-relaxed text-ink-soft">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {e.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
