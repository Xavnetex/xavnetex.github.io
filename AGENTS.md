# Portfolio agent guide

## Architecture
- Static bilingual React/TypeScript/Vite portfolio; deploys to GitHub Pages from main after CI.
- `src/main.tsx`: app shell, navigation, studio, contact and command palette.
- `src/content.ts`: bilingual content; `src/sections.tsx`: interactive sections and terminal.
- `src/motion.ts`: scroll and Canvas animation. `src/style.css`, `src/scenes.css`, `src/responsive.css`: visual system.
- `src/projects.tsx` and `src/projects.css`: project showcase for verified project records.
- V2 starts from portfolio-projects. Keep the studio WebP screen bounds in sync with src/studio.css and the zoom in src/motion.ts. src/journey.tsx holds the story and goals. Test both session outcomes locally.

## Efficient workflow
- Read this guide first; inspect only files relevant to the task and their direct dependencies.
- Preserve existing visual identity, EN/TR parity, accessibility and reduced-motion support.
- Prefer targeted diffs, no unnecessary dependencies, paid APIs, secrets or runtime services.
- Do not fabricate project features, metrics or test results. Verify claims against repository documentation.
- Use a feature branch; do not deploy or merge without owner approval.
- Run focused checks while editing; before merge use `pnpm lint`, `pnpm exec prettier --check src tests *.ts`, `pnpm build`, and `pnpm test`.
- Report changed files, actual test results and remaining blockers briefly. Update this guide only when architecture changes.
