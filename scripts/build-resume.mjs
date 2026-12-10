// Build resume/resume.tex into public/resume.pdf (the file honne.in/resume.pdf
// serves), then refresh the phone preview image.
//
//   npm run resume:build
//
// Needs a LaTeX install with pdflatex (MiKTeX or TeX Live) and Python with
// pymupdf for the preview (pip install pymupdf).

import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "resume", "resume.tex");
const target = join(root, "public", "resume.pdf");

function findPdflatex() {
  const onPath = spawnSync("pdflatex", ["--version"], { stdio: "ignore", shell: process.platform === "win32" });
  if (onPath.status === 0) return "pdflatex";
  const candidates = [
    "C:/Program Files/MiKTeX/miktex/bin/x64/pdflatex.exe",
    join(process.env.LOCALAPPDATA ?? "", "Programs/MiKTeX/miktex/bin/x64/pdflatex.exe"),
  ];
  return candidates.find((p) => existsSync(p));
}

const pdflatex = findPdflatex();
if (!pdflatex) {
  console.error("pdflatex not found. Install MiKTeX (Windows) or TeX Live, then try again.");
  process.exit(1);
}

// Build in a temp folder so .aux/.log files never land in the repo.
const out = mkdtempSync(join(tmpdir(), "resume-"));
try {
  const run = spawnSync(pdflatex, ["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${out}`, source], {
    cwd: join(root, "resume"),
    encoding: "utf8",
  });
  const pdf = join(out, "resume.pdf");
  if (run.status !== 0 || !existsSync(pdf)) {
    console.error((run.stdout ?? "").split("\n").slice(-25).join("\n"));
    console.error("pdflatex failed; public/resume.pdf was not changed.");
    process.exit(1);
  }
  copyFileSync(pdf, target);
  console.log("wrote public/resume.pdf");
} finally {
  rmSync(out, { recursive: true, force: true });
}

const preview = spawnSync(process.platform === "win32" ? "python" : "python3", [join(root, "scripts", "resume-preview.py")], {
  stdio: "inherit",
});
process.exit(preview.status ?? 1);
