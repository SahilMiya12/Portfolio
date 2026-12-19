# Sahil Miya Teli — Portfolio

A high-performance, 2027-style React portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Motion (Framer Motion)**, **Lenis**, and **React Router**.

## Features

- **Dark-first Design System**: CSS variable tokens (`src/styles/tokens.css`) with instant, zero-FOUC dark/light theme persistence (`localStorage` + `prefers-color-scheme`).
- **6 Dedicated Pages + Redirects**:
  - `/` — Hero with rotating roles, quick stats counters, featured projects bento grid, latest experience highlight, and compact GitHub activity heatmap.
  - `/about` — Bio, draw-on-scroll Education timeline (`#education`), filterable Certificates gallery with native `<dialog>` lightbox, and Achievements. (`/education` redirects to `/about#education`.)
  - `/experience` — Internships & Leadership timeline with category filters, expandable details, empty state, and `Person` JSON-LD structured data.
  - `/skills` — Grouped Bento cards (Languages, Frontend, Backend, Databases, DevOps & Tools, AI/ML) with animated proficiency rings.
  - `/problem-solving` — Platform stat cards, topic breakdown chart, full-year GitHub heatmap with year selector & streaks, featured solved problems, and serverless proxy + JSON fallback.
  - `/contact` — Validated contact form with honeypot spam protection, copy-email button, and social links.

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

### Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build (`dist/`)
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint
- `npm run test:run` — Run Vitest + React Testing Library suite
- `npm run format` / `npm run format:check` — Format or check code with Prettier

## Environment Variables

See `.env.example`:

- `VITE_WEB3FORMS_ACCESS_KEY` — Web3Forms access key for the contact form
- `VITE_FORMSPREE_ENDPOINT` — Optional Formspree endpoint (used if set instead of Web3Forms)
- `GITHUB_TOKEN` — Optional server-only GitHub Personal Access Token for `/api/github` GraphQL queries (never prefix with `VITE_`)
- `GITHUB_USERNAME` — Default GitHub username (`SahilMiya12`)
- `VITE_SITE_URL` — Canonical site URL for SEO tags

## Updating Content

All portfolio content lives in `src/data/`:

- **Add a Project**: Append an entry to `PROJECTS_DATA` in `src/data/projects.js` and place its WebP/image in `public/images/`.
- **Add an Internship / Role**: Add an entry to `EXPERIENCE_DATA` in `src/data/experience.js` (remove the `isPlaceholder: true` entry or set `EXPERIENCE_DATA = []` to show the empty state).
- **Add a Certificate**: Add an entry to `CERTIFICATES_DATA` in `src/data/certificates.js` and add its image under `public/images/`.
- **Update Problem Solving Stats**: Replace `[...]` handles and stats in `src/data/problemSolving.json` and `src/data/about.js`.

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com) (Framework Preset: **Vite**).
3. Add environment variables (`VITE_WEB3FORMS_ACCESS_KEY`, and optionally `GITHUB_TOKEN`) in **Project Settings → Environment Variables**.
4. Deploy — `vercel.json` handles SPA routing and `/api/*` serverless functions (`/api/github` and `/api/problem-solving`).
