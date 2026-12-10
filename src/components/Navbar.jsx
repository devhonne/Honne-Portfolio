import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/site";

const links = [
  { label: "Home", to: "#/", match: (r) => r.path === "/" && r.section !== "research" },
  { label: "Projects", to: "#/projects", match: (r) => r.path === "/projects" },
  { label: "Research", to: "#/?s=research", match: (r) => r.section === "research" },
  { label: "Resume", href: profile.resume },
  { label: "let's talk", href: `mailto:${profile.email}` },
];

function ThemeSwitch({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="relative h-7 w-13 shrink-0 rounded-full border border-line-soft bg-surface-2 transition-colors"
    >
      <span
        className={`absolute top-0.5 left-0.5 grid h-5.5 w-5.5 place-items-center rounded-full bg-surface shadow transition-transform duration-300 ${dark ? "translate-x-6" : ""}`}
      >
        {dark ? <Moon size={13} className="text-accent" /> : <Sun size={13} className="text-amber-500" />}
      </span>
    </button>
  );
}

export default function Navbar({ route, navigate, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const item = (l, mobile = false) => {
    const active = l.match?.(route);
    const base = mobile
      ? "block rounded-xl px-4 py-3 text-base"
      : "relative px-1 py-1 text-[0.95rem]";
    const cls = `${base} transition-colors ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`;
    const underline = !mobile && active && (
      <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-accent/70" />
    );
    if (l.href) {
      const external = l.href.endsWith(".pdf");
      return (
        <a key={l.label} href={l.href} className={cls} onClick={() => setOpen(false)} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {l.label}
        </a>
      );
    }
    return (
      <a
        key={l.label}
        href={l.to}
        aria-current={active ? "page" : undefined}
        onClick={(e) => {
          e.preventDefault();
          setOpen(false);
          navigate(l.to.slice(1));
        }}
        className={cls}
      >
        {l.label}
        {underline}
      </a>
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-bg/80 backdrop-blur-md shadow-[0_1px_0_var(--line-soft)]" : ""}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-8" aria-label="Main">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
          className="font-script text-[1.65rem] leading-none text-ink"
        >
          {profile.handle}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => item(l))}
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-ink"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-4 mb-3 rounded-2xl border border-line-soft bg-surface p-2 shadow-lg md:hidden">
          {links.map((l) => item(l, true))}
        </div>
      )}
    </header>
  );
}
