import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { GlossButton, ShimmerButton } from "../components/ui/Buttons";
import { profile } from "../data/site";

// /resume: the resume as a page of the site. Desktop browsers show the real PDF
// (selectable text, clickable links); phones can't display PDFs inline, so they
// get a rendered image (public/resume-preview.png, made by `npm run resume:preview`).
export default function ResumePage() {
  const pdf = profile.resume;
  const fileName = `${profile.name.replaceAll(" ", "-")}-Resume.pdf`;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
      <header className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-end sm:justify-between sm:pt-10">
        <div>
          <h1 className="font-serif text-5xl leading-none tracking-tight text-ink sm:text-6xl">Resume</h1>
          <p className="mt-3 text-[1.05rem] text-muted">{profile.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
          <GlossButton href={pdf} download={fileName} className="max-sm:px-3 max-sm:text-sm">
            Download PDF <Download size={16} />
          </GlossButton>
          <ShimmerButton href={pdf} target="_blank" rel="noreferrer" className="max-sm:px-3 max-sm:text-sm">
            Open PDF <ArrowUpRight size={16} />
          </ShimmerButton>
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="liquid-glass mt-8 rounded-[28px] p-2 sm:p-3"
      >
        <iframe
          src={`${pdf}#view=FitH&toolbar=0&navpanes=0`}
          title={`Resume of ${profile.name}`}
          className="hidden aspect-[1/1.414] w-full rounded-[20px] bg-white md:block"
        />
        <a href={pdf} target="_blank" rel="noreferrer" className="block md:hidden">
          <img
            src="/resume-preview.png"
            alt={`Resume of ${profile.name}. Tap to open the PDF.`}
            width="1323"
            height="1871"
            className="h-auto w-full rounded-[20px] bg-white"
          />
        </a>
      </motion.div>
      <p className="mt-4 text-center text-sm text-muted md:hidden">Tap the page to open the full PDF.</p>
    </div>
  );
}
