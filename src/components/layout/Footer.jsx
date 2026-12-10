import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Check, Copy, Heart } from "lucide-react";
import GooglyEyesButton from "../ui/GooglyEyesButton";
import { profile } from "../../data/site";

const YEAR = new Date().getFullYear();

// Original footer illustration: a little pumpkin carriage, a glass slipper and a
// clock tower under falling hearts.
function FooterArt() {
  return (
    <svg viewBox="0 0 520 150" className="mx-auto block w-full max-w-[520px]" role="img" aria-label="A pumpkin carriage, a clock tower and a glass slipper">
      <defs>
        <radialGradient id="ft-pumpkin" cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffc36a" />
          <stop offset="1" stopColor="#e07f22" />
        </radialGradient>
        <linearGradient id="ft-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9fd0ff" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* ground */}
      <ellipse cx="260" cy="138" rx="250" ry="7" fill="var(--accent-tint)" opacity="0.6" />

      {/* clock tower */}
      <g transform="translate(70 22)">
        <rect x="0" y="34" width="56" height="82" rx="4" fill="var(--cv-castle-low)" />
        <polygon points="-6,36 28,0 62,36" fill="var(--cv-castle-top)" />
        <circle cx="28" cy="62" r="17" fill="#fff8e6" stroke="#d4a133" strokeWidth="3" />
        <line x1="28" y1="62" x2="28" y2="49" stroke="#3a2f16" strokeWidth="2.5" strokeLinecap="round" />
        <g className="footer-hand" style={{ transformOrigin: "28px 62px" }}>
          <line x1="28" y1="62" x2="28" y2="51" stroke="#3a2f16" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <rect x="20" y="92" width="16" height="24" rx="8" fill="var(--cv-window)" />
      </g>

      {/* pumpkin carriage */}
      <g transform="translate(205 30)" className="footer-bob">
        <ellipse cx="55" cy="56" rx="54" ry="40" fill="url(#ft-pumpkin)" />
        <g fill="none" stroke="#b5661a" strokeOpacity="0.7" strokeWidth="2">
          <path d="M55 16 C38 32 38 80 55 96" />
          <path d="M55 16 C72 32 72 80 55 96" />
          <path d="M55 16 C16 28 14 84 55 96" />
          <path d="M55 16 C94 28 96 84 55 96" />
        </g>
        <path d="M42 44 a13 13 0 0 1 26 0 v15 h-26 Z" fill="#fde9a6" stroke="#d4a133" strokeWidth="2" />
        <path d="M55 16 C53 5 62 1 66 6 C70 10 63 14 61 10" fill="none" stroke="#3e7a3a" strokeWidth="3" strokeLinecap="round" />
        <path d="M12 92 Q55 104 98 92" fill="none" stroke="#d4a133" strokeWidth="3" strokeLinecap="round" />
        {[22, 88].map((cx) => (
          <g key={cx} transform={`translate(${cx} 98)`}>
            <g className="footer-wheel">
              <circle r="15" fill="none" stroke="#d4a133" strokeWidth="3" />
              <path d="M-15 0 H15 M0 -15 V15 M-10.5 -10.5 L10.5 10.5 M-10.5 10.5 L10.5 -10.5" stroke="#d4a133" strokeWidth="1.8" />
              <circle r="3.5" fill="#d4a133" />
            </g>
          </g>
        ))}
      </g>

      {/* glass slipper */}
      <g transform="translate(372 76)">
        <path d="M6 32 L12 34 L8 60 L4 60 Z" fill="url(#ft-glass)" stroke="#bfe0ff" strokeWidth="1.2" />
        <path d="M2 4 C0 18 2 28 8 34 C34 50 62 58 92 60 C104 61 110 52 103 44 C86 34 64 28 46 16 C32 7 18 2 2 4 Z" fill="url(#ft-glass)" stroke="#d8eeff" strokeWidth="1.6" />
        <path d="M5 7 C22 9 36 16 46 25" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* sparkles */}
      <g fill="#f3c74f">
        <path className="cover-twinkle" d="M180 40 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" />
        <path className="cover-twinkle" style={{ animationDelay: "1s" }} d="M470 70 l1.6 4.5 4.5 1.6 -4.5 1.6 -1.6 4.5 -1.6 -4.5 -4.5 -1.6 4.5 -1.6 z" />
        <path className="cover-twinkle" style={{ animationDelay: "1.8s" }} d="M340 26 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4 z" />
      </g>
    </svg>
  );
}

// Big edge-to-edge name at the very bottom. The letters are squeezed to fit the
// width exactly (lengthAdjust), which turns the serif into a tall, condensed
// wordmark. A soft rose spotlight follows the pointer across it.
function NameWordmark({ name }) {
  const svgRef = useRef(null);
  const [lit, setLit] = useState(false);
  const x = useMotionValue(500);
  const y = useMotionValue(120);
  const sx = useSpring(x, { stiffness: 200, damping: 28 });
  const sy = useSpring(y, { stiffness: 200, damping: 28 });

  const track = (e) => {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r) return;
    x.set(((e.clientX - r.left) / r.width) * 1000);
    y.set(((e.clientY - r.top) / r.height) * 192);
  };

  const text = (props) => (
    <text
      x="0"
      y="204"
      textLength="1000"
      lengthAdjust="spacingAndGlyphs"
      fontFamily="'Instrument Serif', Georgia, serif"
      fontSize="262"
      {...props}
    >
      {name}
    </text>
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 192"
      className="block w-full select-none"
      role="img"
      aria-label={name}
      onPointerMove={track}
      onPointerEnter={() => setLit(true)}
      onPointerLeave={() => setLit(false)}
    >
      <defs>
        <linearGradient id="wm-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--wm-ink)", stopOpacity: "var(--wm-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--wm-ink)", stopOpacity: "var(--wm-bottom)" }} />
        </linearGradient>
        <linearGradient id="wm-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4a7c1" />
          <stop offset="0.5" stopColor="var(--accent)" />
          <stop offset="1" stopColor="#b9a8f0" />
        </linearGradient>
        <radialGradient id="wm-spot">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="wm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="192">
          <motion.circle cx={sx} cy={sy} r="210" fill="url(#wm-spot)" />
        </mask>
      </defs>
      {text({ fill: "url(#wm-fade)" })}
      <motion.g mask="url(#wm-mask)" initial={false} animate={{ opacity: lit ? 1 : 0 }} transition={{ duration: 0.35 }}>
        {text({ fill: "url(#wm-glow)" })}
      </motion.g>
    </svg>
  );
}

// The email in very large type, with the honne.in domain picked out in a slow
// shimmering gradient. Clicking it writes an email; the button copies it.
function BigEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const at = email.indexOf("@");
  const user = email.slice(0, at);
  const domain = email.slice(at + 1);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      <p className="text-[0.72rem] font-semibold tracking-[0.25em] text-muted uppercase">Write to me at</p>
      <a
        href={`mailto:${email}`}
        className="group mt-3 whitespace-nowrap font-serif text-[clamp(3.1rem,17vw,8.5rem)] leading-[1.05] tracking-tight"
      >
        <span className="text-ink">{user}</span>
        <span className="text-muted/70">@</span>
        <span className="relative inline-block italic">
          <span className="domain-shine pr-[0.06em]">{domain}</span>
          <span
            className="absolute inset-x-0 -bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
            aria-hidden="true"
          />
        </span>
      </a>
      <button
        type="button"
        onClick={copy}
        className="liquid-glass mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.88rem] font-medium text-ink-soft"
      >
        {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
        {copied ? "Copied!" : "Copy email"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="mt-10 scroll-mt-10 border-t border-line-soft">
      <div className="mx-auto max-w-3xl px-4 pt-16 text-center">
        <p className="font-serif text-[2rem] leading-[1.15] italic text-ink sm:text-[2.4rem]">
          Have an idea?
          <br />
          Let&apos;s build something together.
        </p>
        <BigEmail email={profile.email} />
        <div className="mt-8">
          <GooglyEyesButton href={`mailto:${profile.email}`} />
        </div>
        <p className="mt-7 flex items-center justify-center gap-1.5 text-[0.95rem] text-muted">
          Made with <Heart size={14} className="fill-accent text-accent" aria-label="love" /> and curiosity by
          <span className="font-script text-xl text-ink">{profile.handle}</span>
        </p>

        <div className="relative mt-10 pb-4">
          <span className="footer-float absolute top-2 left-[22%] text-accent/60" aria-hidden="true">♥</span>
          <span className="footer-float absolute top-10 right-[20%] text-accent/50" style={{ animationDelay: "1.4s" }} aria-hidden="true">♥</span>
          <FooterArt />
        </div>
        <p className="text-xs text-muted">© {YEAR} {profile.name}. All rights reserved.</p>
      </div>
      <div className="mx-auto mt-6 max-w-6xl overflow-hidden px-3 sm:px-6">
        <NameWordmark name={profile.name} />
      </div>
    </footer>
  );
}
