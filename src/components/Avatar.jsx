import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Monogram crest avatar. To use a photo instead, put it at public/avatar.jpg and
// pass src="/avatar.jpg".
export default function Avatar({ src }) {
  const [boops, setBoops] = useState([]);

  const boop = () => {
    const id = Date.now();
    setBoops((b) => [...b, id]);
    setTimeout(() => setBoops((b) => b.filter((x) => x !== id)), 900);
  };

  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={boop}
        aria-label="Boop the avatar"
        whileTap={{ scale: 0.92, rotate: -6 }}
        whileHover={{ rotate: 3 }}
        transition={{ type: "spring", stiffness: 400, damping: 14 }}
        className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full border-4 border-surface bg-surface shadow-[0_0_0_3px_var(--accent-tint),var(--shadow)] sm:h-32 sm:w-32"
      >
        {src ? (
          <img src={src} alt="Devi Sree Honne" className="h-full w-full object-cover" />
        ) : (
          <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="av-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--cv-sky-top)" />
                <stop offset="1" stopColor="var(--cv-sky-mid)" />
              </linearGradient>
              <linearGradient id="av-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff1bf" />
                <stop offset="1" stopColor="#d4a133" />
              </linearGradient>
            </defs>
            <rect width="120" height="120" fill="url(#av-bg)" />
            {/* tiny crown */}
            <path d="M44 34 L50 24 L56 31 L60 21 L64 31 L70 24 L76 34 Z" fill="url(#av-gold)" />
            <rect x="44" y="34" width="32" height="4" rx="2" fill="url(#av-gold)" />
            <text
              x="60"
              y="83"
              textAnchor="middle"
              fontFamily="'Instrument Serif', Georgia, serif"
              fontStyle="italic"
              fontSize="50"
              fill="var(--av-ink)"
            >
              Dh
            </text>
            <g fill="#ffffff">
              <path d="M92 40 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4 z" />
              <path d="M28 82 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1 z" />
            </g>
          </svg>
        )}
      </motion.button>

      <AnimatePresence>
        {boops.map((id) =>
          [0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i / 6) * Math.PI * 2;
            return (
              <motion.span
                key={`${id}-${i}`}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, x: Math.cos(angle) * 70, y: Math.sin(angle) * 70, scale: 1.1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="pointer-events-none absolute top-1/2 left-1/2 -mt-2 -ml-2 text-base"
                aria-hidden="true"
              >
                {i % 2 ? "✨" : "💗"}
              </motion.span>
            );
          }),
        )}
      </AnimatePresence>
    </div>
  );
}
