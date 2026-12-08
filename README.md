# Pranathi’s Digital Library & Python Lab

A personal digital library for **Data Science** and **Cloud Computing**: lecture notes, sixteen lab
experiments, an in-browser Python runtime, progress tracking, skill roadmaps and a printable ID card.

Built as a static single-page app (React + Vite + TypeScript) — no server, no account, no analytics.

---

## Run locally

```bash
bun install      # or: npm install
bun run dev      # http://127.0.0.1:5173
```

Production build:

```bash
bun run build    # typecheck + build to dist/
bun run preview
```

---

## Edit your details

Every personal detail lives in **`src/data/student.ts`**:

```ts
export const student = {
  name: 'Ragur Pranathi',
  roll: '24102A030103',
  programme: 'B.Tech (Data Science)',
  year: 'Semester 6',
  // …
}
```

Change it there once — the sidebar, home page, ID card, footer and page titles all follow.

Course content lives in **`src/data/subjects.ts`**: modules (sections, key terms), lab scripts and
expected output. Skills, challenges and hackathons are in `src/data/skills.ts` and
`src/data/careers.ts`.

---

## What's inside

| Area | Route | Notes |
| --- | --- | --- |
| Home dashboard | `#/` | Progress, shelf, module index, practice, career, student record |
| Subjects | `#/subjects` | Two enrolled courses with per-subject progress |
| Modules | `#/modules` | 10 modules, full reader, private notes, completion |
| Labs | `#/labs` | 16 experiments with code + expected output |
| Playground | `#/playground` | Real CPython via Pyodide (NumPy, Pandas, SciPy, scikit-learn, Matplotlib) |
| Skills | `#/skills` | 4 roadmaps, 12 challenges, streak |
| Careers | `#/careers` | Target role picker that filters hackathons |
| ID card | `#/id-card` | Printable card |
| About | `#/about` | Colophon and reset |

**Keyboard:** `Ctrl`/`Cmd` + `K` opens search across every module, lab, subject and page.

**Progress** is stored in `localStorage` under `aurum.progress.v2`; the playground keeps its code in
`aurum.playground.code`. Clearing site data resets both.

---

## Deploy to Netlify

`netlify.toml` already pins the build command (`npm run build`), the publish directory (`dist`) and
the SPA redirect, so no dashboard configuration is needed.

**Option A — Git (recommended)**

1. Push this folder to a GitHub repository.
2. Netlify → **Add new site → Import an existing project** → pick the repo.
3. Accept the detected settings and deploy. Every push to `main` redeploys.

**Option B — Netlify CLI**

```bash
npx netlify-cli login
npx netlify-cli init
npx netlify-cli deploy --prod --dir=dist
```

---

## Structure

```
src/
  App.tsx              routes (hash router)
  components/          shell, command palette, rows, UI primitives, icons
  data/                student.ts · subjects.ts · skills.ts · careers.ts
  lib/                 progress store, search index, syntax highlighting
  pages/               home, subjects, modules, labs, playground, skills, careers, id, about
  styles/global.css    design system (ink / navy / gold)
```

Type: Instrument Serif (display), Inter Tight (interface), JetBrains Mono (code).
