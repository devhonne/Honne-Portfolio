import { useRef, useState } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";
import {
  SiArduino, SiCplusplus, SiDocker, SiFastapi, SiGit, SiGithub, SiGooglegemini, SiLangchain,
  SiLanggraph, SiMongodb, SiOpencv, SiPostgresql, SiPython, SiQiskit, SiReact, SiScikitlearn,
  SiStreamlit, SiYolo,
} from "react-icons/si";
import { FaDatabase, FaJava } from "react-icons/fa6";
import { techStack } from "../data/site";

// Two rows of tech pills drifting in opposite directions. Scrolling the
// page or dragging a row speeds them up, and they ease back afterwards.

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

function Row({ items, speed, boost }) {
  const track = useRef(null);
  const x = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    const half = track.current ? track.current.scrollWidth / 2 : 0;
    if (!half) return;
    const step = speed * (delta / 1000) * (1 + Math.abs(boost.get()));
    let next = x.get() - step;
    next = ((next % half) - half) % half; // wrap into [-half, 0)
    x.set(next);
  });

  return (
    <div className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <motion.ul ref={track} style={{ x }} className="flex w-max gap-3 pr-3">
        {[...items, ...items].map((t, i) => (
          <Pill key={`${t.name}-${i}`} {...t} />
        ))}
      </motion.ul>
    </div>
  );
}

export default function TechMarquee() {
  const [reduced] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const half = Math.ceil(techStack.length / 2);

  // Momentum from page scroll ...
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothScroll = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const scrollBoost = useTransform(smoothScroll, [-1500, 0, 1500], [5, 0, 5], { clamp: false });
  // ... and from dragging a row sideways.
  const drag = useMotionValue(0);
  const dragBoost = useSpring(drag, { damping: 30, stiffness: 120 });
  const boost = useTransform(() => scrollBoost.get() + dragBoost.get());
  const lastX = useRef(null);

  if (reduced) {
    return (
      <ul className="flex flex-wrap gap-2.5" aria-label="Tech stack">
        {techStack.map((t) => (
          <Pill key={t.name} {...t} />
        ))}
      </ul>
    );
  }

  return (
    <div
      className="-mx-1 cursor-grab touch-pan-y space-y-1 select-none active:cursor-grabbing"
      aria-label="Tech stack"
      onPointerDown={(e) => {
        lastX.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (lastX.current == null) return;
        drag.set(Math.min(12, Math.abs(e.clientX - lastX.current) * 0.6));
        lastX.current = e.clientX;
      }}
      onPointerUp={() => {
        lastX.current = null;
        drag.set(0);
      }}
      onPointerLeave={() => {
        lastX.current = null;
        drag.set(0);
      }}
    >
      <Row items={techStack.slice(0, half)} speed={38} boost={boost} />
      <Row items={techStack.slice(half)} speed={-30} boost={boost} />
      <p className="sr-only">{techStack.map((t) => t.name).join(", ")}</p>
    </div>
  );
}
