# Devi Sree Honne · Portfolio

Personal portfolio of **Devi Sree Honne**, a final-year B.Tech CSE (AI & ML) student at SRM University AP, covering research in computer vision, TinyML and quantum machine learning, a published patent, and agentic AI projects.

**Live site: [honne.in](https://honne.in)** · Email: [dev@honne.in](mailto:dev@honne.in)

[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-F43F5E?style=flat-square&logo=framer&logoColor=white)](https://motion.dev/)

## Features

- **Hero** with an illustrated fairytale cover (dusk in light mode, midnight in dark mode), a fairytale-princess avatar whose eyes follow your cursor (or finger) and blink, and a typing role line
- **Liquid glass** navbar, tiles, pills and buttons over softly drifting colour orbs, with a sheen that follows the pointer
- **Sections:** at-a-glance stats, about, scrolling tech stack, research paper and patent, experience accordion, featured projects, education and certifications, GitHub activity heatmap, and links
- **Projects page** (`/projects`) with category filters and a card for every project
- **Resume page** (`/resume`) showing the PDF in the page, with Download and Open buttons; phones get a sharp image preview
- **Light and dark themes**, saved per visitor, with no flash on load
- Responsive down to phone width (with a glass bottom tab bar on phones), keyboard accessible, and respects reduced-motion settings

## Project structure

```text
honne-Portfolio/
├── resume/
│   └── resume.tex                 # LaTeX source of the resume (edit this)
├── public/                        # served as-is
│   ├── resume.pdf                 # built resume, served at /resume.pdf
│   ├── resume-preview.png         # phone preview of the PDF (generated)
│   ├── favicon.svg
│   └── _redirects                 # Netlify: serve index.html for /resume etc.
├── scripts/
│   ├── build-resume.mjs           # resume.tex → public/resume.pdf + preview
│   ├── resume-preview.py          # renders resume-preview.png from the PDF
│   └── update-github-activity.mjs # refreshes the heatmap data
├── src/
│   ├── data/
│   │   ├── site.js                # ← all text and links live here
│   │   └── github-activity.json   # contribution calendar (generated)
│   ├── pages/                     # HomePage, ProjectsPage, ResumePage
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   ├── home/                  # Hero, Highlights, Research, Experience, Education,
│   │   │                          # TechMarquee, GitHubActivity, SocialLinks
│   │   ├── shared/                # Avatar, CoverArt, EmailPill, ProjectCard, Section
│   │   └── ui/                    # SkyToggle, Gloss/Shimmer buttons, GooglyEyesButton, AmbientOrbs
│   ├── App.jsx                    # theme + tiny router (/, /projects, /resume)
│   ├── main.jsx
│   └── index.css                  # design tokens (light/dark) and animations
├── index.html
├── vercel.json                    # Vercel: serve index.html for /resume etc.
└── vite.config.js
```

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/devhonne/honne-Portfolio.git
cd honne-Portfolio
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |
| `npm run update:activity` | Refresh the GitHub heatmap (needs the GitHub CLI, `gh auth login`) |
| `npm run resume:build` | Build `resume/resume.tex` into `public/resume.pdf` and refresh the preview (needs pdflatex and `pip install pymupdf`) |
| `npm run resume:preview` | Only re-render the phone preview from `public/resume.pdf` |

## Updating content

- **Text, projects, experience, links:** edit `src/data/site.js`.
- **Resume:** edit `resume/resume.tex`, then run `npm run resume:build`.
- **Avatar photo:** save it as `public/avatar.jpg` and pass `src="/avatar.jpg"` to `<Avatar />` in `src/components/home/Hero.jsx`.
- **Colours:** change the tokens at the top of `src/index.css` (`--accent`, `--bg`, …); dark-mode values sit under `[data-theme="dark"]`.

## Deployment

The site is static, so any static host works: build command `npm run build`, output directory `dist`.

Pages such as `/resume` and `/projects` are handled in the browser, so the host must serve `index.html` for them. This is already set up for Vercel (`vercel.json`), Netlify (`public/_redirects`) and GitHub Pages (the build writes `dist/404.html`). On GitHub Pages, serve it from a custom domain or a `<user>.github.io` repo; a project sub-path like `/honne-Portfolio/` would also need `base` set in `vite.config.js`.

## License

[MIT](LICENSE) © Devi Sree Honne
