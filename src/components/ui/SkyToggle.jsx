import { motion } from "framer-motion";

// Miniature day/night sky theme switch: a glass pill holding a tiny sky. Day is
// a blue sky with a sun-orb on the left; night fades to navy with stars and the
// orb glides right to become the moon.

const STARS = [
  { x: 42, y: 22, d: 0 },
  { x: 56, y: 58, d: 0.4 },
  { x: 30, y: 52, d: 0.8 },
  { x: 66, y: 26, d: 0.2 },
];

export default function SkyToggle({ theme, onToggle }) {
  const night = theme === "dark";
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={night ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={night}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative h-8 w-[60px] shrink-0 overflow-hidden rounded-full border border-white/40 shadow-[inset_0_1px_3px_rgb(255_255_255/0.35),inset_0_-4px_10px_rgb(0_0_0/0.25),0_6px_16px_-8px_rgb(0_0_0/0.45)]"
    >
      <span className="absolute inset-0 bg-gradient-to-b from-[#0a1330] to-[#1b2a5e]" />
      <motion.span
        className="absolute inset-0 bg-gradient-to-b from-[#6fa3d8] to-[#b6d4f0]"
        initial={false}
        animate={{ opacity: night ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
      <motion.span className="absolute inset-0" initial={false} animate={{ opacity: night ? 1 : 0 }} transition={{ duration: 0.5 }}>
        {STARS.map((s) => (
          <motion.span
            key={`${s.x}-${s.y}`}
            className="absolute h-[2px] w-[2px] rounded-full bg-white shadow-[0_0_3px_white]"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: s.d, ease: "easeInOut" }}
          />
        ))}
      </motion.span>
      {/* little clouds */}
      <motion.span
        className="absolute bottom-1 right-2 h-2 w-4 rounded-full"
        initial={false}
        animate={{ backgroundColor: night ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.9)", x: night ? -24 : 0 }}
        transition={{ duration: 0.6 }}
      />
      {/* orb: warm sun by day, cool moon by night */}
      <motion.span
        className="absolute top-1 left-1 h-6 w-6 rounded-full"
        initial={false}
        animate={{
          x: night ? 28 : 0,
          background: night
            ? "radial-gradient(circle at 35% 30%, #ffffff, #e9eefb 60%, #c9d6ee)"
            : "radial-gradient(circle at 35% 30%, #fff6c9, #ffd35c 65%, #f2b33d)",
          boxShadow: night
            ? "0 0 12px 3px rgba(180,205,255,0.5), inset -3px -2px 0 rgba(150,170,210,0.45)"
            : "0 0 12px 4px rgba(255,211,92,0.65), inset 0 1px 2px rgba(255,255,255,0.8)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />
    </motion.button>
  );
}
