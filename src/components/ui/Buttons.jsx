import { useState } from "react";
import { motion } from "framer-motion";

// Two hero buttons: a gloss button (a drifting iridescent blush/lilac/gold
// surface with a glossy highlight arc) and a shimmer button (a glass pill with
// a light streak that sweeps across it every few seconds). Both render as links.

export function GlossButton({ children, className = "", ...props }) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-[0.95rem] font-semibold text-[#2a1d22] select-none shadow-[0_12px_26px_-12px_rgb(120_50_80/0.55)] ${className}`}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: "linear-gradient(115deg, #f4c9d6 0%, #cdbdf0 22%, #fbe0b8 40%, #f2b8c8 58%, #c3b4ea 76%, #f8d3db 100%)",
          backgroundSize: "220% 220%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-0.5 h-1/2 rounded-full bg-white/40 blur-[3px]" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.a>
  );
}

export function ShimmerButton({ children, className = "", ...props }) {
  const [burst, setBurst] = useState(0);
  return (
    <motion.a
      onPointerEnter={() => setBurst((b) => b + 1)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`liquid-glass relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-[0.95rem] font-semibold text-ink select-none ${className}`}
      {...props}
    >
      <motion.span
        key={burst}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-10"
        style={{ background: "linear-gradient(115deg, transparent, rgba(255,255,255,0.15), rgba(255,255,255,0.85), rgba(255,255,255,0.15), transparent)" }}
        initial={{ left: "-25%" }}
        animate={{ left: "125%" }}
        transition={{ duration: burst ? 0.55 : 0.9, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.2 }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.a>
  );
}
