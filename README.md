# Anmol Agarwal — Portfolio

A premium, dark-first personal portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion. All content is sourced directly from the uploaded resume — see `lib/data.ts`, the single source of truth.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Before you deploy — things to fill in

The resume PDF's LinkedIn/GitHub header links are unfilled placeholders (`linkedin.com/in/` and `github.com/` with no username), and the project GitHub links are mentioned in text but not hyperlinked in the PDF. Everything else on the site is pulled straight from the resume — nothing else is fabricated.

Open `lib/data.ts` and update:

- `profile.linkedin` — your real LinkedIn URL
- `profile.github` — your real GitHub URL
- `projects[].github` — the real repository URL for each of the 3 projects
- `siteUrl` in `app/layout.tsx`, plus the URLs in `app/robots.ts` and `app/sitemap.ts` — once you have a real domain

## Project structure

```
app/               Routes, layout, global styles, SEO (robots/sitemap/icon)
components/        All UI sections (Hero, Skills, Projects, Contact, etc.)
lib/data.ts        Single source of truth — all resume-derived content
public/            Profile photo + downloadable resume PDF
```

## Notes

- Dark/light theme toggle persists via `localStorage`, applied before hydration to avoid flash.
- `prefers-reduced-motion` is respected throughout (loader, cursor glow, typing effect).
- The contact form opens the visitor's email client with a pre-filled message (no backend/API needed). Swap in a form service (Formspree, Resend, etc.) if you'd like server-side delivery instead.
