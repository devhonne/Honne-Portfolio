# Devi Sree Honne · Portfolio

Personal portfolio of **Devi Sree Honne**, a final-year B.Tech CSE (AI & ML) student at SRM University AP, covering research in computer vision, TinyML and quantum machine learning, a published patent, and agentic AI projects.

[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-F43F5E?style=flat-square&logo=framer&logoColor=white)](https://motion.dev/)

## Features

- **Hero** with an illustrated fairytale cover (dusk in light mode, midnight in dark mode), a fairytale-princess avatar whose eyes follow your cursor (or finger) and blink, and a typing role line
- **Liquid glass** navbar, tiles, pills and buttons over softly drifting colour orbs, with a sheen that follows the pointer
- **Sections:** at-a-glance stats, about, scrolling tech stack, research paper and patent, experience accordion, featured projects, education and certifications, GitHub activity heatmap, and links
- **Projects page** with category filters and a card for every project
- **Light and dark themes**, saved per visitor, with no flash on load
- Responsive down to phone width (with a glass bottom tab bar on phones), keyboard accessible, and respects reduced-motion settings

## Project structure

```text
Devisree-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf                 # linked from "View Resume"
├── scripts/
│   └── update-github-activity.mjs # refreshes the heatmap data
├── src/
│   ├── data/
│   │   ├── site.js                # ← all text and links live here
│   │   └── github-activity.json   # contribution calendar (generated)
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── ProjectsPage.jsx
│   ├── components/                # Navbar, Hero, CoverArt, Avatar, Research,
│   │   │                          # Experience, ProjectCard, GitHubActivity, Footer…
│   │   └── ui/                    # SkyToggle, Gloss/Shimmer buttons, GooglyEyesButton, AmbientOrbs
│   ├── App.jsx                    # theme + tiny hash router (#/ and #/projects)
│   └── index.css                  # design tokens (light/dark) and animations
├── resume.tex                     # LaTeX source of the resume
└── index.html
```

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/devhonne/Devisree-portfolio.git
cd Devisree-portfolio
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

## Updating content

- **Text, projects, experience, links:** edit `src/data/site.js`.
- **Resume:** rebuild `resume.tex` (`pdflatex resume.tex`) and copy the PDF to `public/resume.pdf`.
- **Avatar photo:** save it as `public/avatar.jpg` and pass `src="/avatar.jpg"` to `<Avatar />` in `src/components/Hero.jsx`.
- **Colours:** change the tokens at the top of `src/index.css` (`--accent`, `--bg`, …); dark-mode values sit under `[data-theme="dark"]`.

## Deployment

The site is static, so any static host works. On Vercel or Netlify use build command `npm run build` and output directory `dist`. For GitHub Pages under a sub-path, set `base: "/Devisree-portfolio/"` in `vite.config.js` first.

## License

[MIT](LICENSE) © Devi Sree Honne
