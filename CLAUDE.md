# CLAUDE.md

@.claude/Instructions/UserRequests.md

## Claude Notes

<!-- For humans: Claude records project knowledge below (the rule is in UserRequests.md §4). Keep only what Claude cannot infer from the code. Run /fill-claude-notes to draft it. HTML comments are stripped before Claude reads this file, so they cost no tokens. -->

### Overrides of UserRequests.md

The owner decided these imported rules do NOT apply to this repo; follow the line here instead.

- §4 README: `README.md` stays Japanese-only; do not add `README.ja.md` or an English README.
- §5 UI localization: UI supports Japanese and English. Japanese is the source text; the first visit follows the browser language (Japanese browsers → ja, others → en), then the saved choice. New UI strings go in `src/i18n/messages.ts` for both languages, and content prose in `src/content.ts` as `{ ja, en }`. Static HTML (`index.html`, `scripts/copy-pages.mjs`) stays Japanese for SEO.
- §8 Frontend: keep React + TSX components; do not migrate to Vue or Single File Components.
- §10 Naming: keep existing file and directory names (`src/hooks`, `useOcean.ts`, `copy-pages.mjs`, …); new files follow the surrounding style, not UpperCamelCase.

### Commands

- Install: `pnpm install` (Node 22; pnpm version pinned in `package.json` `packageManager`)
- Dev server: `pnpm dev` (Vite on 127.0.0.1)
- Type check: `pnpm typecheck`
- Hub URL-matching checks: `node scripts/check-hub.mjs` (needs `pnpm install` first; the only automated test)
- Production build: `pnpm build` (typecheck + Vite build + `scripts/copy-pages.mjs`, which writes `dist/projects/index.html`, `404.html`, `secret.html`, `.nojekyll`)
- Check under a project-site base: `BASE_PATH=/Aotumuri-site/ pnpm build && pnpm preview --base /Aotumuri-site/`

### Conventions

- Stack is Vite + React 19 + TypeScript.
- `README.md` is Japanese-only and documents where each part of the site is edited; update it when you move or add a section.
- Deploy: every push to `main` runs `.github/workflows/deploy.yml` and publishes to https://aotumuri.github.io/. The owner commits straight to `main` (no PRs).
- Works list is fixed to the 12 owner-chosen repos plus fixed OpenFront facts in `src/data/github-activity.json`; never auto-add projects or fetch live PR counts.
- `src/data/hub-projects.json` is a snapshot of hub's `_data/projects.json`, used only as the offline fallback for 404 and `/projects/`; do not add it to the top page.
- New standalone pages need a matching entry in `scripts/copy-pages.mjs` (title, description, canonical, noindex).

### Gotchas

- `/docs/` is git-ignored, so `docs/verification.md` and `docs/works-sources.md` linked from the README exist only on the owner's machine.
- Hidden features (secret page, `.w.` shortcut, below-seabed link) are intentional; don't remove or "fix" them.
- All asset paths must respect Vite `base` (`import.meta.env.BASE_URL`); CI sets `BASE_PATH` from `actions/configure-pages`.
- `public/robots.txt` allows only listed search crawlers and blocks AI-training crawlers on purpose.
