import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, FlaskConical, FolderKanban, Home, Mail } from "lucide-react";
import SkyToggle from "../ui/SkyToggle";
import { profile } from "../../data/site";

// Floating liquid-glass navbar. On desktop the active page is marked by a pill
// that slides between links; on phones the links move to a bottom tab bar
// with icons.

const links = [
  { label: "Home", icon: Home, to: "/", match: (r) => r.path === "/" && !["research", "contact"].includes(r.section) },
  { label: "Projects", icon: FolderKanban, to: "/projects", match: (r) => r.path === "/projects" },
  { label: "Research", icon: FlaskConical, to: "/#research", match: (r) => r.path === "/" && r.section === "research" },
  { label: "Resume", icon: FileText, to: "/resume", match: (r) => r.path === "/resume" },
  // Scrolls down to the "Let's talk" section at the bottom of the home page.
  { label: "Let's talk", icon: Mail, to: "/#contact", match: (r) => r.path === "/" && r.section === "contact" },
];

const spring = { type: "spring", stiffness: 420, damping: 32 };

function linkProps(l, navigate) {
  if (l.href) return { href: l.href, ...(l.external ? { target: "_blank", rel: "noreferrer" } : {}) };
  return {
    href: l.to,
    onClick: (e) => {
      e.preventDefault();
      navigate(l.to);
    },
  };
}

function DesktopLinks({ route, navigate }) {
  const [hovered, setHovered] = useState(null);
  return (
    <ul className="hidden items-center gap-0.5 md:flex" onPointerLeave={() => setHovered(null)}>
      {links.map((l) => {
        const active = l.match?.(route);
        return (
          <li key={l.label} className="relative">
            <a
              {...linkProps(l, navigate)}
              aria-current={active ? "page" : undefined}
              onPointerEnter={() => setHovered(l.label)}
              className={`relative z-10 block rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors duration-300 ${
                active ? "text-btn-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  transition={spring}
                  className="absolute inset-0 -z-10 rounded-full bg-btn shadow-[0_2px_10px_rgb(0_0_0/0.18)]"
                />
              )}
              {!active && hovered === l.label && (
                <motion.span layoutId="nav-hover" transition={spring} className="absolute inset-0 -z-10 rounded-full bg-ink/[0.06]" />
              )}
              {l.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function MobileTabBar({ route, navigate }) {
  return (
    <nav
      aria-label="Main"
      className="liquid-glass fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-sm items-center justify-between rounded-[26px] p-1.5 md:hidden"
    >
      {links.map((l) => {
        const active = l.match?.(route);
        const Icon = l.icon;
        return (
          <a
            key={l.label}
            {...linkProps(l, navigate)}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[20px] px-1 py-1.5 text-[0.66rem] font-medium transition-colors ${
              active ? "text-btn-ink" : "text-ink-soft"
            }`}
          >
            {active && <motion.span layoutId="tab-active" transition={spring} className="absolute inset-0 rounded-[20px] bg-btn" />}
            <Icon size={19} strokeWidth={2} className="relative" aria-hidden="true" />
            <span className="relative truncate">{l.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export default function Navbar({ route, navigate, theme, onToggleTheme }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="liquid-glass mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pr-2.5 pl-5 sm:h-16 sm:pr-3 sm:pl-7">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="font-script text-[1.6rem] leading-none text-ink"
          >
            {profile.handle}
          </a>
          <nav aria-label="Main" className="hidden md:block">
            <DesktopLinks route={route} navigate={navigate} />
          </nav>
          <SkyToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>
      <MobileTabBar route={route} navigate={navigate} />
    </>
  );
}
