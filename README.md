# PC Digital Solutions — Portfolio

The personal portfolio of **Aldo Chernes-Pineda** — Cybersecurity & IAM AI Engineer, founder of PC Digital Solutions, and creator of the **CyberShield AI** platform.

A dark, cinematic single-page site that opens on an interactive brand-board entrance, then walks through the CyberShield universe, engineering case studies, and community work.

- **Live:** [pcdigitalsolutions.me](https://pcdigitalsolutions.me) *(deploy in progress)*
- **Flagship project:** [CyberShield AI — El Guardián](https://cybershield.pcdigitalsolutions.tech)

---

## Highlights

- **Interactive brand entrance** — a full-screen cover where each brand emblem (CyberShield AI, PC Digital Solutions, Latinxs for Cybersecurity, the Identity Suite) is a clickable portal into the site. Shows once per session, dissolves into the page on entry.
- **The CyberShield universe** — a showcase of the flagship multi-agent defense platform: El Guardián (the routing brain) and its squad of four specialist agents.
- **Engineering case studies** — long-form write-ups at `/work/[slug]`: multi-agent cyber defense, resilient enterprise networking, a HIPAA-aligned healthcare data platform, and a NIST 800-53 security-awareness program.
- **Data-driven content** — all copy and links live in one file (`src/lib/content.ts`); sections read from it.
- **Motion & theme** — Framer Motion reveals over a deep-space navy / guardian-cyan / championship-gold design system, with reduced-motion support.
- **Production-ready** — SEO metadata, Open Graph / Twitter images, `sitemap.ts`, and `robots.ts` built in.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 · TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Fonts | Geist / Geist Mono (`next/font`) |
| Hosting | Vercel |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
src/
  app/
    layout.tsx          # root layout + SEO metadata
    page.tsx            # home page — composes the entrance + sections
    work/[slug]/        # individual case-study pages
    sitemap.ts, robots.ts, opengraph-image.tsx
  components/
    entrance.tsx        # interactive brand-board entrance
    nav.tsx, footer.tsx
    sections/           # hero, universe, build, cases, about, community, contact, signature
    ui.tsx, icons.tsx, reveal.tsx
  lib/
    content.ts          # single source of truth for all copy, links, and case studies
public/
  brand/                # brand board, emblems, headshot
  resume.pdf
```

## Editing content

Site copy, navigation, links, skills, stats, and full case-study bodies are all defined in **`src/lib/content.ts`** — edit there and the sections update automatically. No component changes needed for routine copy edits.

## Deployment

Deployed on **Vercel** — connect this repository and every push to `main` ships to production. Set the production domain to `pcdigitalsolutions.me` in the Vercel project settings.

## Contact

**Aldo Chernes-Pineda** — Cybersecurity & IAM AI Engineer

- Email: [aacp@pcdigitalsolutions.tech](mailto:aacp@pcdigitalsolutions.tech)
- LinkedIn: [linkedin.com/in/aldochernes-pineda](https://www.linkedin.com/in/aldochernes-pineda)
- GitHub: [PC-DigitalSolutions](https://github.com/PC-DigitalSolutions)

---

© PC Digital Solutions. Code and content are the author's own work; case-study engagement details are anonymized and generalized.
