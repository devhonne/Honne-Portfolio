# Devisree Honne — Personal Developer Portfolio

> **High-Performance, Responsive Portfolio for an AI & Machine Learning Undergraduate**  
> *B.Tech Computer Science Engineering (AI & ML) • SRM University AP (Graduation: 2027)*

[![React](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12-f43f5e?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Oracle Certified](https://img.shields.io/badge/Oracle_Certified-Java_SE_17_OCP-f80000?style=for-the-badge&logo=oracle&logoColor=white)](https://education.oracle.com/)

---

## 🌟 Overview

This repository contains the source code for the personal portfolio of **Devisree Honne**, an Artificial Intelligence and Machine Learning undergraduate at **SRM University AP** (Class of 2027).

Designed specifically for **recruiters, research supervisors, and engineering leaders**, this portfolio highlights real technical depth across:
1. **Edge AI & TinyML**: Low-latency quantized CNN inference on microcontrollers.
2. **Computer Vision**: Real-time license plate detection & OCR (ANPR).
3. **Data Engineering**: Automated, containerized ETL DAGs with Apache Airflow, Docker, and PostgreSQL.
4. **Full-Stack Web**: MERN architecture with authentication and seat telemetry.
5. **Quantum Machine Learning**: Variational Quantum Circuits (VQCs) using Qiskit & PennyLane.

---

## 🎨 Design Philosophy & Features

- **Premium Dark Palette**: Deep blacks (`#030712`), midnight navy, cosmic violet, and vibrant cyan/purple glow accents.
- **Glassmorphism**: Backdrop blur cards with smooth hover lift and glowing boundary states.
- **Animated Role Titles**: Interactive typewriter displaying dynamic roles (`AI/ML Engineer`, `Software Developer`, `Data Engineer`, `Computer Vision Researcher`, `Quantum ML Explorer`).
- **Interactive Project Modals**: Deep-dive modals illustrating architecture diagrams, engineering tradeoffs, and tech stacks.
- **Interactive Skills Filter**: Multi-category filter (Languages, AI/ML, Data Engineering, Web Dev, Tools, Quantum) with real-time search.
- **One-Click Resume System**: Built-in resume viewer modal and direct 1-click download of `Devisree_Honne_Resume.pdf`.
- **Interactive Contact Hub**: Field validation, copy-to-clipboard email feedback toast, and direct LinkedIn/GitHub connections.
- **SEO & Social Sharing Ready**: Complete OpenGraph, Twitter Card, and Google bot metadata embedded.

---

## 📂 Project Structure

```text
Devisree-portfolio/
├── public/
│   ├── Devisree_Honne_Resume.pdf    # Downloadable official resume PDF
│   ├── resume.pdf                   # Duplicate path for /resume.pdf
│   ├── favicon.svg                  # Custom glowing DH monogram favicon
│   └── images/                      # High-res SVG technical project architecture diagrams
│       ├── tinyml-pest.svg
│       ├── anpr-system.svg
│       ├── data-pipeline.svg
│       ├── campus-events.svg
│       ├── quantum-nn.svg
│       └── avatar.svg
├── src/
│   ├── assets/                      # Raw design assets & image sources
│   ├── components/
│   │   ├── About.jsx                # Academic background & engineering philosophy
│   │   ├── Achievements.jsx         # Hackathons & Quantum community awards
│   │   ├── BackgroundParticles.jsx  # Ambient light orbs & tech mesh grid
│   │   ├── Certifications.jsx       # Oracle Certified Professional: Java SE 17
│   │   ├── Contact.jsx              # Direct form, copy email, and socials
│   │   ├── Experience.jsx           # Internships timeline with date notices
│   │   ├── Footer.jsx               # Footer, copyright, and smooth back-to-top
│   │   ├── Hero.jsx                 # Animated typewriter, introduction & CTAs
│   │   ├── Icons.jsx                # Clean SVG icon components (GitHub, LinkedIn)
│   │   ├── Navbar.jsx               # Fixed glassmorphic navigation bar
│   │   ├── ProjectModal.jsx         # Detailed project architecture modal
│   │   ├── Projects.jsx             # 5 core project cards with category tabs
│   │   ├── Research.jsx             # SafeHold SOS (Patent) & Quantum ML research
│   │   ├── ResumeModal.jsx          # Interactive CV preview & direct download
│   │   ├── SectionHeader.jsx        # Reusable glowing section title component
│   │   └── Skills.jsx               # Filterable technical toolkit & search bar
│   ├── data/
│   │   └── portfolioData.js         # Single source of truth for all personal data
│   ├── utils/
│   │   └── helpers.js               # Smooth scrolling & copy-to-clipboard utilities
│   ├── App.jsx                      # Main app shell assembling all components
│   ├── index.css                    # Tailwind CSS v4 setup, variables & custom styles
│   └── main.jsx                     # Vite React root renderer
├── index.html                       # HTML5 entry with comprehensive SEO metadata
├── vite.config.js                   # Vite configuration with @tailwindcss/vite
└── package.json                     # Project scripts and dependencies
```

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) + custom vector SVGs
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Linter**: [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (0 errors, 0 warnings)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher recommended, tested on Node v25.2.1)
- npm (v9.0.0 or higher)

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/devisree-honne/Devisree-portfolio.git
cd Devisree-portfolio
npm install
```

### 2. Development Server

Start the local Vite dev server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### 3. Production Build

To bundle and optimize the application for production:

```bash
npm run build
```

The compiled files will be output to the `dist/` directory.

### 4. Local Production Preview

To test the production build locally:

```bash
npm run preview
```

### 5. Code Quality / Linting

Verify lint rules and clean syntax:

```bash
npm run lint
```

---

## 📝 Customization & Updating Details

All portfolio content is decoupled and organized in a single file: `src/data/portfolioData.js`.

### Updating Contact Email
In `src/data/portfolioData.js`:
```javascript
export const personalInfo = {
  // ...
  links: {
    github: "https://github.com/devisree-honne",
    linkedin: "https://www.linkedin.com/in/devisreehonne",
    email: "your.official.email@srmuniv.edu.in", // <-- Update your real email here
  }
};
```

### Updating Project GitHub Repositories
In `src/data/portfolioData.js`, each project contains its GitHub URL and tags:
```javascript
{
  id: "tinyml-pest-detection",
  title: "TinyML-Based Pest Detection",
  github: "https://github.com/devisree-honne/your-repo-name",
  // ...
}
```

### Updating the Resume PDF
To update your downloadable resume, simply place your new PDF into the `public/` directory named `Devisree_Honne_Resume.pdf` (and `resume.pdf`). It is immediately available for download without modifying any code.

---

## 🌐 Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import the `Devisree-portfolio` repository.
4. Framework Preset: **Vite**.
5. Click **"Deploy"**.

### Deploy to Netlify
1. Connect your repository to [Netlify](https://www.netlify.com/).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click **"Deploy site"**.

### Deploy to GitHub Pages
1. In `vite.config.js`, set `base: '/<repository-name>/'` (if deploying to a subpath).
2. Run `npm run build`.
3. Deploy the `dist` folder via GitHub Actions or the `gh-pages` branch.

---

## 📄 License & Attribution

Designed and engineered by **Devisree Honne**.  
Licensed under the [MIT License](LICENSE).
