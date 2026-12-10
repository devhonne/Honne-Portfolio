import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

// Original fairytale-princess portrait (a nod to the Cinderella story: golden
// updo, glass-blue gown and a glass-drop necklace). Her eyes follow the cursor,
// or your finger on touch screens, and she blinks now and then.
// To use a photo instead, put it at public/avatar.jpg and pass src="/avatar.jpg".

const EYE_RANGE = 1.9; // how far (in SVG units) the irises can travel
const EYES_AT = { x: 60 / 120, y: 59 / 120 }; // midpoint between the eyes, as a fraction of the box

function useReducedMotion() {
  const [reduced] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  return reduced;
}

function useGaze(boxRef) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.6 });

  useEffect(() => {
    const idle = { timer: 0 };
    const lookAt = (px, py) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      const cx = box.left + box.width * EYES_AT.x;
      const cy = box.top + box.height * EYES_AT.y;
      const dx = px - cx;
      const dy = py - cy;
      const reach = Math.min(1, Math.hypot(dx, dy) / 180);
      const angle = Math.atan2(dy, dx);
      x.set(Math.cos(angle) * EYE_RANGE * reach);
      y.set(Math.sin(angle) * EYE_RANGE * 0.8 * reach);
    };

    // When nobody is pointing (touch screens, or the cursor has been still a
    // while) she glances around on her own.
    const wander = () => {
      clearTimeout(idle.timer);
      idle.timer = setTimeout(function glance() {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * EYE_RANGE;
        x.set(Math.cos(a) * r);
        y.set(Math.sin(a) * r * 0.6);
        idle.timer = setTimeout(glance, 1800 + Math.random() * 2200);
      }, 3500);
    };

    const onMove = (e) => {
      lookAt(e.clientX, e.clientY);
      wander();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    wander();
    return () => {
      clearTimeout(idle.timer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, [boxRef, x, y]);

  return { x: sx, y: sy };
}

function useBlink(enabled) {
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    let t;
    const loop = () => {
      t = setTimeout(() => {
        setClosed(true);
        t = setTimeout(() => {
          setClosed(false);
          loop();
        }, 140);
      }, 2600 + Math.random() * 3200);
    };
    loop();
    return () => clearTimeout(t);
  }, [enabled]);
  return closed;
}

function Eye({ cx, gaze, closed, happy }) {
  return (
    <g>
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={{ scaleY: closed || happy ? 0.08 : 1 }}
        transition={{ duration: 0.09 }}
      >
        <ellipse cx={cx} cy="59" rx="5.4" ry="5.9" fill="#ffffff" />
        <clipPath id={`eye-${cx}`}>
          <ellipse cx={cx} cy="59" rx="5.4" ry="5.9" />
        </clipPath>
        <g clipPath={`url(#eye-${cx})`}>
          <motion.g style={{ x: gaze.x, y: gaze.y }}>
            <circle cx={cx} cy="59.6" r="3.7" fill="url(#pa-iris)" />
            <circle cx={cx} cy="59.6" r="1.75" fill="#14203d" />
            <circle cx={cx + 1.2} cy="58.2" r="1" fill="#ffffff" />
            <circle cx={cx - 1.1} cy="61" r="0.45" fill="#ffffff" opacity="0.8" />
          </motion.g>
        </g>
      </motion.g>
      {/* upper lash line, with a little flick on the outer corner */}
      <path
        d={
          cx < 60
            ? `M${cx - 6} 58.4 Q${cx} 51.6 ${cx + 5.8} 57.6 M${cx - 6} 58.4 l-1.8 -1.6`
            : `M${cx - 5.8} 57.6 Q${cx} 51.6 ${cx + 6} 58.4 M${cx + 6} 58.4 l1.8 -1.6`
        }
        fill="none"
        stroke="#4a3426"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {happy && (
        <path
          d={`M${cx - 4.6} 60 Q${cx} 55.4 ${cx + 4.6} 60`}
          fill="none"
          stroke="#4a3426"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function Princess({ gaze, closed, happy }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="pa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cv-sky-top)" />
          <stop offset="0.7" stopColor="var(--cv-sky-mid)" />
          <stop offset="1" stopColor="var(--cv-sky-low)" />
        </linearGradient>
        <linearGradient id="pa-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08f" />
          <stop offset="1" stopColor="#e3ac45" />
        </linearGradient>
        <linearGradient id="pa-hair-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c164" />
          <stop offset="1" stopColor="#c98f2e" />
        </linearGradient>
        <linearGradient id="pa-gown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9e6ff" />
          <stop offset="1" stopColor="#7fb3e8" />
        </linearGradient>
        <radialGradient id="pa-sleeve" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#f2f9ff" />
          <stop offset="1" stopColor="#9cc9f2" />
        </radialGradient>
        <radialGradient id="pa-iris" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#8cc4ff" />
          <stop offset="1" stopColor="#2f63b8" />
        </radialGradient>
        <radialGradient id="pa-skin" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffe9dc" />
          <stop offset="1" stopColor="#f6cdb6" />
        </radialGradient>
      </defs>

      {/* backdrop */}
      <rect width="120" height="120" fill="url(#pa-sky)" />
      <g fill="var(--cv-star)">
        <path className="cover-twinkle" d="M14 26 l1.2 3.4 3.4 1.2 -3.4 1.2 -1.2 3.4 -1.2 -3.4 -3.4 -1.2 3.4 -1.2 z" />
        <path className="cover-twinkle" style={{ animationDelay: "1.2s" }} d="M101 18 l1 2.8 2.8 1 -2.8 1 -1 2.8 -1 -2.8 -2.8 -1 2.8 -1 z" />
        <circle className="cover-twinkle" style={{ animationDelay: "0.6s" }} cx="104" cy="48" r="1.1" />
        <circle className="cover-twinkle" style={{ animationDelay: "2s" }} cx="20" cy="56" r="0.9" />
      </g>

      {/* hair, back layer */}
      <path d="M26 64 C22 34 40 18 60 18 C80 18 98 34 94 64 C93 80 88 92 82 96 L38 96 C32 92 27 80 26 64 Z" fill="url(#pa-hair-dark)" />

      {/* neck and shoulders */}
      <path d="M52 76 L52 92 Q60 96 68 92 L68 76 Z" fill="#f2c3a8" />
      <path d="M22 120 C24 104 36 96 52 94 Q60 98 68 94 C84 96 96 104 98 120 Z" fill="url(#pa-skin)" />

      {/* necklace with a glass drop */}
      <path d="M48 96 Q60 106 72 96" fill="none" stroke="#e9c26a" strokeWidth="0.9" />
      <path d="M60 103.2 l2.6 3.6 -2.6 3.4 -2.6 -3.4 z" fill="#d6eeff" stroke="#9cc9f2" strokeWidth="0.6" />

      {/* gown */}
      <path d="M26 120 C30 112 40 108 48 110 Q60 116 72 110 C80 108 90 112 94 120 Z" fill="url(#pa-gown)" />
      <path d="M48 110 Q60 116 72 110" fill="none" stroke="#eaf6ff" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="27" cy="108" r="12" fill="url(#pa-sleeve)" />
      <circle cx="93" cy="108" r="12" fill="url(#pa-sleeve)" />
      <path d="M20 103 Q25 98 31 99" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <path d="M86 99 Q92 98 97 102" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />

      {/* face */}
      <ellipse cx="60" cy="60" rx="20.5" ry="23" fill="url(#pa-skin)" />
      <ellipse cx="39.6" cy="63" rx="2.6" ry="4" fill="#f6cdb6" />
      <ellipse cx="80.4" cy="63" rx="2.6" ry="4" fill="#f6cdb6" />
      {/* glass-drop earrings */}
      <circle cx="39.4" cy="69.6" r="1.7" fill="#d6eeff" stroke="#9cc9f2" strokeWidth="0.5" />
      <circle cx="80.6" cy="69.6" r="1.7" fill="#d6eeff" stroke="#9cc9f2" strokeWidth="0.5" />

      {/* brows */}
      <path d="M46 50.6 Q51 47.6 56 49.6" fill="none" stroke="#b98a45" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M64 49.6 Q69 47.6 74 50.6" fill="none" stroke="#b98a45" strokeWidth="1.3" strokeLinecap="round" />

      <Eye cx={51} gaze={gaze} closed={closed} happy={happy} />
      <Eye cx={69} gaze={gaze} closed={closed} happy={happy} />

      {/* cheeks, nose, smile */}
      <ellipse cx="46" cy="68" rx="4" ry="2.4" fill="#ff8fab" opacity="0.32" />
      <ellipse cx="74" cy="68" rx="4" ry="2.4" fill="#ff8fab" opacity="0.32" />
      <path d="M60.4 62.5 Q59.2 66.4 61.4 66.8" fill="none" stroke="#e2a98d" strokeWidth="1" strokeLinecap="round" />
      {happy ? (
        <path d="M54.2 71.4 Q60 79 65.8 71.4 Z" fill="#c4486a" stroke="#c4486a" strokeWidth="1" strokeLinejoin="round" />
      ) : (
        <path d="M55.4 72 Q60 75.6 64.6 72" fill="none" stroke="#c4486a" strokeWidth="1.5" strokeLinecap="round" />
      )}

      {/* hair, front: side-swept fringe and face-framing locks */}
      <path d="M38.6 58 C36 38 46 28 60 28 C76 28 85 38 82 56 C78 44 70 38 62 38 C56 44 46 48 38.6 58 Z" fill="url(#pa-hair)" />
      <path d="M40 52 C35 62 36 74 40.6 82 C42 72 41.6 62 43 54 Z" fill="url(#pa-hair)" />
      <path d="M80 52 C85 62 84 74 79.4 82 C78 72 78.4 62 77 54 Z" fill="url(#pa-hair)" />
      <path d="M48 40 Q56 34 66 36" fill="none" stroke="#fff3c4" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

      {/* updo bun */}
      <circle cx="60" cy="20" r="11" fill="url(#pa-hair)" />
      <path d="M53 16 Q60 11 67 16" fill="none" stroke="#fff3c4" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />

      {/* ribbon headband with a little star */}
      <path d="M38.4 42 Q60 22 81.6 42" fill="none" stroke="#7fb3e8" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M38.4 42 Q60 22 81.6 42" fill="none" stroke="#d6eeff" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
      <path d="M60 27.2 l1.2 2.6 2.8 0.4 -2 2 0.5 2.8 -2.5 -1.3 -2.5 1.3 0.5 -2.8 -2 -2 2.8 -0.4 z" fill="#fff6d6" stroke="#e9c26a" strokeWidth="0.5" />
    </svg>
  );
}

export default function Avatar({ src }) {
  const boxRef = useRef(null);
  const reduced = useReducedMotion();
  const gaze = useGaze(boxRef);
  const blink = useBlink(!reduced && !src);
  const [boops, setBoops] = useState([]);
  const happy = boops.length > 0;

  const boop = () => {
    const id = Date.now();
    setBoops((b) => [...b, id]);
    setTimeout(() => setBoops((b) => b.filter((x) => x !== id)), 900);
  };

  return (
    <div className="relative">
      <motion.button
        ref={boxRef}
        type="button"
        onClick={boop}
        aria-label="Say hi to the princess"
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 400, damping: 14 }}
        className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full border-4 border-surface bg-surface shadow-[0_0_0_3px_var(--accent-tint),var(--shadow)] sm:h-32 sm:w-32"
      >
        <span className="block h-full w-full overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/0.4)]">
          {src ? (
            <img src={src} alt="Devi Sree Honne" className="h-full w-full object-cover" />
          ) : (
            <Princess gaze={gaze} closed={blink} happy={happy} />
          )}
        </span>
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
