# seoyeonpark1223.github.io

Personal portfolio of Seoyeon Park: AI Software Engineer.

Built with Next.js (App Router, static export), Tailwind CSS v4, and shadcn/ui
components themed with Vercel's Geist design tokens and the Geist Sans/Mono fonts.
Deployed to GitHub Pages by GitHub Actions.

## Develop

Requires [pnpm](https://pnpm.io) 12. pnpm downloads the Node.js version pinned in
`package.json` (`devEngines.runtime`) for this project, so no global Node is needed.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # eslint + tsc
pnpm build      # static site in out/
pnpm start      # serve out/ locally
```

## Edit content

All copy lives in `src/content/`; pages only render it.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, hero intro, links, header avatar, "How I work" principles |
| `experience.ts` | Work case studies (`/work/[slug]`) |
| `projects.ts` | Project case studies (`/projects/[slug]`); `featured: true` gets a large card |
| `skills.ts` | Skills, spoken languages, "Outside work" |
| `education.ts` | Schools with coursework and course projects (`/education/[slug]`), overall GPA |
| `activities.ts` | Activities & honors, certificates |
| `types.ts` | The shapes above, documented |
| `index.ts` | Re-exports everything; import from `@/content` |

A case-study section is a title plus blocks. A block is a paragraph (`string`),
`{ list: [...] }`, `{ steps: [{ label, text }] }` (Problem → Approach → Result),
`{ figure: {...} }` or `{ video: {...} }`. Sections are numbered in order, so an
"Architecture" diagram is just the last section. Images and videos go in
`public/images/`.

To reorder the home page, change the `sections` list in `src/app/page.tsx`;
the numbered eyebrows ("01 · …") follow. Header links live in `src/lib/site.ts`.

## Structure

```
src/
  app/                 routes: home, education/[slug], work/[slug], projects/[slug], 404, sitemap, robots
  components/
    ui/                shadcn/ui primitives (button, badge)
    home/              home page sections
    case-study/        detail pages: header, numbered sections, blocks, video
  content/             typed site content
  lib/                 site config and helpers
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds, and
publishes `out/` to GitHub Pages. The repository's Pages source must be set to
**GitHub Actions** (Settings → Pages → Build and deployment).
