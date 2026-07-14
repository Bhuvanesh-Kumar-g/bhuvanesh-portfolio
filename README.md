# Bhuvanesh Kumar G — Portfolio

A premium, from-scratch AI engineer portfolio. React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion.

The signature piece is the hero **console demo**: it re-plays a real trace from your
Agentic Database Copilot (Intent → SQL → Safety → Validator → Exec → Insight),
typed out live, instead of a generic particle background.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. Build for production with `npm run build`
(outputs to `dist/`); preview that build with `npm run preview`.

## Before you deploy — 3 things to add

1. **Resume** — drop your PDF into `public/resume.pdf` (exact filename). It
   powers both the preview iframe and the download button in the Connect section.
2. **Photo** — drop a photo into `public/photo.jpg`, then in
   `src/components/About.tsx` replace the initials placeholder `<span>` with:
   ```jsx
   <img src="/photo.jpg" alt={profile.name} className="w-full h-full object-cover" />
   ```
3. **Email** — set your real address in `src/data/portfolio.ts` (`profile.email`).
   The contact form currently opens the visitor's email client via `mailto:`
   pre-filled with their message — no backend or API keys required. If you'd
   rather have messages land silently in an inbox, wire up
   [EmailJS](https://www.emailjs.com/) (free tier) inside
   `src/components/Connect.tsx`'s `handleSubmit`.

Everything else — name, roles, projects, skills, experience, achievements,
research, and the assistant's FAQ answers — lives in **`src/data/portfolio.ts`**.
Edit that one file to update the whole site.

## What's real vs. what's a placeholder

- **GitHub stats card** — pulls live from `github-readme-stats.vercel.app`
  using your GitHub username. No setup needed, updates automatically.
- **"Ask about Bhuvanesh" assistant** (bottom-right) — a small rule-based
  FAQ matcher over the content in `portfolio.ts`. It works instantly on
  deploy with zero API keys. If you'd rather have it call a real LLM, see
  the note at the bottom of `src/components/AiAssistant.tsx`.
- **Resume preview / photo** — placeholders until you add the files above.

## Deploying

**Vercel**
```bash
npm i -g vercel
vercel
```
Framework preset: Vite. Build command `npm run build`, output directory `dist`.

**Netlify**
```bash
npm i -g netlify-cli
netlify deploy --prod
```
Build command `npm run build`, publish directory `dist`.

Either way: push this folder to a GitHub repo first, then "Import Project"
from the Vercel or Netlify dashboard for automatic redeploys on every push.

## Design notes

- Palette: near-black ink (`#0A0E12`) with an amber signal accent (`#F2A93B`)
  and a teal data accent (`#4FD1C5`) — pulled from the annotation/telemetry
  language of your CV and dashboard projects, not a default purple/cyan theme.
- Type: Space Grotesk (display) + IBM Plex Sans (body) + IBM Plex Mono
  (data, badges, code, nav) — a technical pairing that matches the
  developer-tool subject matter.
- All section dividers, trace badges, and the `// eyebrow` labels are the
  same structural device reused throughout, echoing the real agent-pipeline
  badges from your flagship project.
- Respects `prefers-reduced-motion`; dark/light theme toggle re-themes via
  CSS custom properties, so component code never branches on theme.
