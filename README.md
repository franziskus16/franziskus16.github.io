# francescgimenez.com

My personal portfolio: a single page with my projects, experience and contact details.

**Live:** https://francescgimenez.com

![Portfolio](docs/preview.png)

## Tech

- Vue 3 with `<script setup>` and TypeScript (strict)
- Vite
- Plain CSS with custom properties, self-hosted fonts (Archivo and JetBrains Mono)
- Vitest and Vue Test Utils
- Deployed to GitHub Pages with GitHub Actions on every push to `main`

## How it's organised

All the text lives in [`src/data/content.ts`](src/data/content.ts), typed, so updating the site (a new project, a new job) never means touching the components.

```
src/
├── components/     # SiteHeader, HeroSection, CaseStudiesSection, ProjectCard, ProjectsSection…
├── data/           # content.ts: profile, case studies, projects, experience, skills
├── App.vue         # home page
├── CaseStudyPage.vue
└── style.css       # design tokens and base styles
work/
└── <slug>/index.html   # one page per case study, served at /work/<slug>/
public/
├── case-studies/   # case study images
├── projects/       # project screenshots
└── Francesc_Gimenez_CV.pdf
```

### Adding a case study

1. Add an entry to `caseStudies` in `src/data/content.ts`.
2. Put its images in `public/case-studies/<slug>/`.
3. Copy `work/pet-meal-planner/index.html` to `work/<slug>/index.html` and change the title, meta tags and `data-slug`. Vite picks up every folder in `work/` automatically.

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
npm run test:ci   # tests
npm run build     # type check and production build in dist/
```
