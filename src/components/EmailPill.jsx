import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";

// Glass pill showing the email address: click the address to write an email,
// or the copy button to put it on the clipboard.
export default function EmailPill({ email, className = "" }) {
  const [copied, setCopied] = useState(false);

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
    <div className={`liquid-glass inline-flex items-center rounded-full py-1 pr-1 pl-4 text-[0.92rem] ${className}`}>
      <a href={`mailto:${email}`} className="flex min-w-0 items-center gap-2 font-medium text-ink-soft transition-colors hover:text-accent">
        <Mail size={15} className="shrink-0 text-accent" aria-hidden="true" />
        <span className="truncate">{email}</span>
      </a>
      <span className="mx-2 h-4 w-px bg-line" aria-hidden="true" />
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "done" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
