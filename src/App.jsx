import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AmbientOrbs from "./components/ui/AmbientOrbs";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ResumePage from "./pages/ResumePage";

// Tiny path router: "/", "/projects" and "/resume". A section on the home page
// is targeted with a normal anchor, e.g. "/#research".
const PAGES = {
  "/": "Devi Sree Honne · AI/ML Research",
  "/projects": "Projects · Devi Sree Honne",
  "/resume": "Resume · Devi Sree Honne",
};

function readRoute() {
  // Links from the old hash version (#/projects, #/?s=research) move to real paths.
  const { hash } = window.location;
  if (hash.startsWith("#/")) {
    const [legacyPath, query = ""] = hash.slice(1).split("?");
    const section = new URLSearchParams(query).get("s");
    window.history.replaceState(null, "", (legacyPath || "/") + (section ? `#${section}` : ""));
  }
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return { path: path in PAGES ? path : "/", section: window.location.hash.slice(1) || null };
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  // Keep the phone's browser bar and its auto-dark opt-out in step with the theme.
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#110f10" : "#fffdfb");
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", `only ${theme}`);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
}

// Switching themes: the new theme grows out of the toggle as a soft circle
// (View Transitions API). Browsers without it get a gentle colour cross-fade,
// and reduced-motion users get an instant switch.
function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = useCallback(
    (e) => {
      const next = theme === "dark" ? "light" : "dark";
      const root = document.documentElement;
      const swap = () => {
        applyTheme(next);
        flushSync(() => setTheme(next));
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        swap();
        return;
      }

      if (!document.startViewTransition) {
        root.classList.add("theme-fade");
        swap();
        window.setTimeout(() => root.classList.remove("theme-fade"), 650);
        return;
      }

      // Grow from the centre of the toggle (works for taps, clicks and keyboard).
      const box = e?.currentTarget?.getBoundingClientRect?.();
      const x = box ? box.left + box.width / 2 : window.innerWidth - 48;
      const y = box ? box.top + box.height / 2 : 40;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      const transition = document.startViewTransition(swap);
      transition.ready
        .then(() => {
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {});
    },
    [theme],
  );

  return [theme, toggle];
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onPop = () => setRoute(readRoute());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = PAGES[route.path];
  }, [route.path]);

  // Scroll to a home section, or to the top on page change.
  useEffect(() => {
    if (route.section) {
      requestAnimationFrame(() =>
        document.getElementById(route.section)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [route]);

  // Liquid-glass sheen: point the highlight of the glass under the pointer at it.
  useEffect(() => {
    const onMove = (e) => {
      // Touch would leave the glare parked wherever the finger last was.
      if (e.pointerType === "touch") return;
      const el = e.target.closest?.(".liquid-glass");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const navigate = useCallback((to) => {
    window.history.pushState(null, "", to);
    setRoute(readRoute());
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col pb-24 md:pb-0">
      <AmbientOrbs />
      <Navbar route={route} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1 pt-20 sm:pt-24">
        {route.path === "/projects" && <ProjectsPage />}
        {route.path === "/resume" && <ResumePage />}
        {route.path === "/" && <HomePage navigate={navigate} />}
      </main>
      <Footer />
    </div>
  );
}
