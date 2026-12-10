import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AmbientOrbs from "./components/ui/AmbientOrbs";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

// Tiny hash router: "#/" is home, "#/projects" is the projects page.
// A section on home can be targeted with "#/?s=research".
function readRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = hash.split("?");
  const section = new URLSearchParams(query).get("s");
  return { path: path === "/projects" ? "/projects" : "/", section };
}

function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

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
    window.location.hash = to;
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col pb-24 md:pb-0">
      <AmbientOrbs />
      <Navbar route={route} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1 pt-20 sm:pt-24">
        {route.path === "/projects" ? <ProjectsPage /> : <HomePage navigate={navigate} />}
      </main>
      <Footer />
    </div>
  );
}
