"""Render page 1 of public/resume.pdf to public/resume-preview.png.

Phones can't show PDFs inline, so the /resume page shows this image there.
Run after replacing the PDF:  npm run resume:preview   (needs: pip install pymupdf)
"""
from pathlib import Path

import pymupdf

root = Path(__file__).resolve().parent.parent
doc = pymupdf.open(root / "public" / "resume.pdf")
pix = doc[0].get_pixmap(dpi=160, alpha=False)
out = root / "public" / "resume-preview.png"
pix.save(out)
print(f"wrote {out.relative_to(root)} ({pix.width}x{pix.height}, {out.stat().st_size // 1024} KB)")
