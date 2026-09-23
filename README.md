# FORMA — Premium Architecture & Modern Living

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-19-blue.svg?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4.svg?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.0+-646CFF.svg?style=for-the-badge&logo=vite)](https://vite.dev/)

**An editorial, frontend-only open-source architectural website celebrating quiet materiality, disciplined geometry, and enduring spatial clarity.**

[Live Demo](https://0kaveennimsara0.github.io/living_website/) · [Report Bug](https://github.com/0KaveenNimsara0/living_website/issues) · [Request Feature](https://github.com/0KaveenNimsara0/living_website/issues)

</div>

---

## 🏛️ Creative Direction & Art Direction

**FORMA** was conceived as an architectural editorial monograph rather than a standard corporate or SaaS layout. It is defined by:

- **Canvas & Surfaces:** Pale powder-blue outer frame (`#dce5eb`), warm off-white content surfaces (`#fcfbf9`), and muted stone (`#f4f3ef`).
- **Typography:** Architectural sans-serif headlines using **Syne** (tight, bold, uppercase tracking) combined with **Plus Jakarta Sans** for body readability.
- **Composition:** Asymmetric layouts, generous whitespace, disciplined fine borders (`#121316`/10), and intentional crops.
- **Signature Hero:** Monumental 3-line headline (*“SPACES / FOR BETTER / LIVING”*), studio monograph badge, circular directional trigger, and layered architectural plate with overlapping metadata.

---

## 🧭 Routes & Features

| Route | Name | Highlights |
|---|---|---|
| `/` | **Home** | Signature Hero, Editorial Ethos statement, Asymmetric 3-Project Selected Works, Numbered Disciplines (`01`–`04`), Architectural Diptych, Interactive 4-Phase Design Process Accordion, Closing Monograph Call to Action, and Studio Footer. |
| `/projects` | **Selected Works** | Interactive category filters (*All*, *Residential*, *Cultural*, *Interior*, *Pavilion*), real-time search by location or title, and accessible empty state with one-click reset. |
| `/projects/:slug` | **Project Dossier** | Full bleed photography, project dossier table, technical specifications, design narrative chapters, and curated multi-aspect ratio gallery (portrait, landscape, panoramic). |
| `/studio` | **The Studio** | Practice profile (*“Quiet Architecture for a Loud World”*), 4 Core Principles (*Restraint as Luxury*, *Material Honesty*, *Topographical Harmony*, *Atmospheric Durability*), and tactile material studies. |
| `/contact` | **Inquiries** | Accessible commission inquiry form with input validation, project typologies, budget ranges, timeline options, pending submission states, and simulated confirmation feedback (zero backend required). |

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build System:** [Vite 8](https://vite.dev/) with `@tailwindcss/vite`
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with centralized design tokens
- **Routing:** [React Router v7](https://reactrouter.com/) (SPA with route scroll restoration)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Syne & Plus Jakarta Sans via Google Fonts

---

## 📂 Project Structure

```text
forma-architecture/
├── public/
│   ├── favicon.svg             # Custom geometric FORMA architectural monogram
│   └── images/                 # Local image directory
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Wordmark, desktop nav, and responsive mobile drawer
│   │   │   ├── Footer.tsx      # Studio monograph details, navigation, and notices
│   │   │   └── Layout.tsx      # Global layout wrapper with scroll-to-top handler
│   │   └── ui/                 # Reusable UI primitives
│   ├── config/
│   │   └── site.ts             # Centralized site metadata, contacts, navigation & GitHub config
│   ├── data/
│   │   ├── projects.ts         # Architectural project collection, specs & galleries
│   │   └── studio.ts           # Studio services, process phases & principles
│   ├── features/
│   │   └── home/
│   │       └── Hero.tsx        # Signature Hero section with asymmetric layout
│   ├── lib/
│   │   └── utils.ts            # Class merging utility (clsx + tailwind-merge)
│   ├── pages/
│   │   ├── Home.tsx            # Home editorial content
│   │   ├── HomePage.tsx        # Home composite (Hero + Sections)
│   │   ├── Projects.tsx        # Archive with live search and category filtering
│   │   ├── ProjectDetail.tsx   # Detailed project case study dossier
│   │   ├── Studio.tsx          # Studio philosophy, team monograph, and principles
│   │   └── Contact.tsx         # Accessible inquiry form with simulated transmission
│   ├── styles/
│   │   └── index.css           # Tailwind v4 setup and design tokens
│   ├── App.tsx                 # Client router configuration
│   └── main.tsx                # React application entrypoint
├── CONTRIBUTING.md             # Contribution guidelines & coding conventions
├── CREDITS.md                  # Asset notices & photography credits
├── LICENSE                     # MIT License
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or 20+ recommended)
- `npm` or `pnpm`

### Installation

```bash
# Clone the repository
git clone https://github.com/0KaveenNimsara0/forma-architecture.git

# Navigate into the project directory
cd forma-architecture

# Install dependencies
npm install
```

### Development Server

Run the local development server at `http://localhost:5173`:

```bash
npm run dev
```

### Production Build

Compile TypeScript and build an optimized production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## ⚙️ Customization

### Changing the GitHub Repository URL & Studio Info

All studio contact details, office addresses, phone numbers, and repository URLs are located in a single file:

👉 [`src/config/site.ts`](src/config/site.ts)

```typescript
export const siteConfig = {
  name: 'FORMA',
  tagline: 'Architecture & Modern Living',
  openSource: {
    githubRepoUrl: 'https://github.com/0KaveenNimsara0/forma-architecture',
    license: 'MIT',
  },
  // ...
}
```

### Adding New Architectural Projects

To add or modify projects, edit [`src/data/projects.ts`](src/data/projects.ts). Each project entry supports rich specifications, multiple gallery crops (portrait, landscape, panoramic), and design narratives.

---

## 🌐 Static Host Deployment & SPA Fallback

Because FORMA uses client-side routing (`react-router-dom`), ensure all routes fallback to `index.html`.

### GitHub Pages Deployment Options

#### Option A: Manual deployment using `gh-pages` (One command)
```bash
npm run deploy
```
This builds the latest static files into `./dist` and pushes them directly to the `gh-pages` branch on your GitHub repository.

#### Option B: Automated via GitHub Actions
This repository includes a pre-configured workflow in `.github/workflows/deploy.yml`:
1. Push your repository to GitHub (`main` branch).
2. Go to **Settings** > **Pages** in your GitHub repository.
3. Under **Build and deployment** > **Source**, choose **GitHub Actions**.
4. The workflow will automatically build and deploy your site to `https://0kaveennimsara0.github.io/living_website/`.

### Vercel (`vercel.json`)
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify (`public/_redirects`)
```text
/*    /index.html   200
```

---

## 📄 License & Asset Credits

- **Code License:** Distributed under the **[MIT License](LICENSE)**. © 2026 Kaveen Nimsara and FORMA contributors.
- **Photography & Typography:** See **[CREDITS.md](CREDITS.md)** for photography reuse attribution under the Unsplash license and typography licenses (SIL Open Font License).
- **Contributing:** Please read **[CONTRIBUTING.md](CONTRIBUTING.md)** before submitting pull requests.