import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

// A "Let's talk" pill whose two eyes follow the cursor. On hover the label
// swaps and the eyes go happy (^ ^).

function Eye({ happy }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  useEffect(() => {
    const onMove = (e) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(8, Math.hypot(e.clientX - cx, e.clientY - cy) / 10);
      x.set(Math.cos(angle) * dist);
      y.set(Math.sin(angle) * dist);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <span ref={ref} className="relative grid h-[30px] w-[30px] place-items-center overflow-hidden rounded-full bg-white shadow-inner">
      <motion.span
        style={{ x: sx, y: sy }}
        animate={{ scaleY: happy ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="absolute h-[12px] w-[12px] rounded-full bg-[#1d1a1b]"
      >
        <span className="absolute top-[2px] right-[2px] h-[3px] w-[3px] rounded-full bg-white" />
      </motion.span>
      <AnimatePresence>
        {happy && (
          <motion.svg
            key="happy"
            viewBox="0 0 20 20"
            className="absolute h-4 w-4"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.15 }}
          >
            <path d="M3 13 Q10 3 17 13" fill="none" stroke="#1d1a1b" strokeWidth="3" strokeLinecap="round" />
          </motion.svg>
        )}
      </AnimatePresence>
    </span>
  );
}

export default function GooglyEyesButton({ href, label = "Let's talk", hoverLabel = "Say hello!" }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.a
      href={href}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="relative inline-flex items-center gap-3 rounded-full bg-[#1d1a1b] py-2 pr-2.5 pl-6 text-white shadow-[var(--shadow)] dark:ring-1 dark:ring-white/15 select-none"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <span className="relative h-5 w-[92px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={hover ? "hover" : "idle"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center text-[0.95rem] font-semibold whitespace-nowrap"
          >
            {hover ? hoverLabel : label}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Eye happy={hover} />
        <Eye happy={hover} />
      </span>
    </motion.a>
  );
}
