# Prasanth B — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**,
deployed on **Vercel**.

**Live:** https://prasanth-portfolio.vercel.app _(update after your first deploy)_

---

## Highlights

- **App Router + React Server Components** — every page is statically prerendered; only the
  contact endpoint runs on demand.
- **Strict TypeScript** end to end, including a fully typed content layer in `src/data`.
- **Design-token system** — every colour lives in CSS custom properties in `globals.css` and is
  redeclared once for dark mode. No component hard-codes a hex value.
- **True dark mode** via `next-themes` (class strategy) with no flash on load.
- **Motion** — scroll-linked reveals, a stagger system, magnetic buttons, a spotlight-on-hover
  card, a scroll-drawn experience timeline and count-up stats. All of it collapses gracefully
  under `prefers-reduced-motion`.
- **Generated imagery** — the favicon and the 1200×630 social card are rendered with
  `next/og`, so they never drift from the site copy.
- **SEO** — per-page metadata, Open Graph + Twitter cards, `sitemap.xml` and `robots.txt`.
- **Accessible** — skip link, visible focus rings, semantic landmarks, labelled controls,
  and no horizontal overflow from 320px upward.

## Stack

| Area       | Choice                                     |
| ---------- | ------------------------------------------ |
| Framework  | Next.js 16 (App Router, Turbopack)         |
| Language   | TypeScript (strict)                        |
| Styling    | Tailwind CSS v4 + CSS custom properties    |
| Animation  | Motion (`motion/react`)                    |
| Icons      | lucide-react + hand-written brand SVGs     |
| Theming    | next-themes                                |
| Hosting    | Vercel                                     |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
src/
├── app/                    # routes, metadata, sitemap, OG image, API
│   ├── about|skills|projects|experience|contact/
│   ├── api/contact/        # POST endpoint for the contact form
│   ├── icon.tsx            # generated favicon
│   └── opengraph-image.tsx # generated social card
├── components/
│   ├── layout/             # navbar, footer, theme toggle, scroll progress
│   ├── sections/           # hero, about, skills, experience, projects, contact
│   └── ui/                 # reveal, magnetic, spotlight card, section, buttons
├── data/                   # site config, skills, experience, projects  ← edit here
└── lib/                    # helpers
```

## Editing content

All copy and data live in `src/data` — you should rarely need to touch a component:

| File            | What it holds                                                     |
| --------------- | ----------------------------------------------------------------- |
| `site.ts`       | Name, role, email, phone, socials, résumé path, stats, nav links   |
| `projects.ts`   | Project cards, the filter categories and the "also shipped" list   |
| `experience.ts` | Roles, highlights and education                                    |
| `skills.ts`     | Skill groups, proficiency levels and the marquee strip             |

Three things worth setting after cloning:

1. **LinkedIn** — add your URL to `site.socials.linkedin` in `src/data/site.ts`; the icon
   appears automatically once it's non-empty.
2. **Photo** — drop a square image at `public/profile.jpg` and set `site.photo` to
   `"/profile.jpg"`. Until then the About panel shows a monogram.
3. **Live URL** — update `site.url` once Vercel gives you the domain, so OG tags and the
   sitemap point at the right place.

## Résumé download

`public/Prasanth-B-Resume.pdf` is what the Résumé buttons serve. Replace that file whenever
you update your CV — the filename is referenced once, via `site.resumePath`.

## Contact form

The form posts to `/api/contact`. Without a mail provider configured it responds with
`MAIL_NOT_CONFIGURED`, and the client falls back to opening the visitor's own email app with the
message pre-filled — so it always works.

To receive submissions directly in your inbox, add these in Vercel → Settings → Environment
Variables (see `.env.example`):

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=prasanth223344@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

The endpoint validates input and carries a honeypot field to drop bot submissions.

## Deploying to Vercel

```bash
git init && git add -A && git commit -m "Portfolio"
gh repo create prasanth-portfolio --public --source=. --push   # or push to GitHub manually
```

Then at [vercel.com/new](https://vercel.com/new): import the repo, accept the detected Next.js
settings, and deploy. Every push to `main` redeploys automatically.

---

© Prasanth B
