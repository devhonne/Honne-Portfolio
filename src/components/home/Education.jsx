import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "../../data/site";

export default function Education() {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <div className="dashed-box divide-y divide-line-soft md:col-span-3">
        {education.map((e) => (
          <div key={e.school} className="flex items-start justify-between gap-4 px-5 py-4">
            <div className="flex gap-3">
              <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">{e.school}</p>
                <p className="text-[0.92rem] text-muted">{e.detail}</p>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-semibold text-ink">{e.score}</p>
              <p className="text-[0.85rem] text-muted">{e.years}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="dashed-box flex flex-col gap-3 p-5 md:col-span-2">
        <p className="text-xs font-semibold tracking-wider text-muted uppercase">Certifications</p>
        {certifications.map((c) => (
          <div key={c.name} className="flex gap-3">
            <Award size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium leading-snug text-ink">{c.name}</p>
              <p className="text-[0.85rem] text-muted">{c.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
