import {
  SiArduino, SiCplusplus, SiDocker, SiFastapi, SiGit, SiGithub, SiGooglegemini, SiLangchain,
  SiLanggraph, SiMongodb, SiOpencv, SiPostgresql, SiPython, SiQiskit, SiReact, SiScikitlearn,
  SiStreamlit, SiYolo,
} from "react-icons/si";
import { FaDatabase, FaJava } from "react-icons/fa6";
import { techStack } from "../data/site";

const icons = {
  SiArduino, SiCplusplus, SiDocker, SiFastapi, SiGit, SiGithub, SiGooglegemini, SiLangchain,
  SiLanggraph, SiMongodb, SiOpencv, SiPostgresql, SiPython, SiQiskit, SiReact, SiScikitlearn,
  SiStreamlit, SiYolo, FaDatabase, FaJava,
};

function Pill({ name, icon, color }) {
  const Icon = icons[icon];
  return (
    <li className="flex shrink-0 items-center gap-2 rounded-full border border-line-soft bg-surface px-4 py-2 text-[0.92rem] font-medium text-ink-soft shadow-[0_4px_14px_-8px_rgb(0_0_0/0.25)]">
      {Icon && <Icon size={16} style={{ color }} className="tech-icon" aria-hidden="true" />}
      {name}
    </li>
  );
}

function Row({ items, reverse, duration }) {
  return (
    <div
      className="marquee overflow-hidden py-1.5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      style={{ "--marquee-duration": duration }}
    >
      <ul className="marquee-track flex w-max gap-3" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {[...items, ...items].map((t, i) => (
          <Pill key={`${t.name}-${i}`} {...t} />
        ))}
      </ul>
    </div>
  );
}

export default function TechMarquee() {
  const half = Math.ceil(techStack.length / 2);
  return (
    <div className="-mx-1 space-y-2" aria-label="Tech stack">
      <Row items={techStack.slice(0, half)} duration="36s" />
      <Row items={techStack.slice(half)} duration="42s" reverse />
      <p className="sr-only">{techStack.map((t) => t.name).join(", ")}</p>
    </div>
  );
}
