# Repository guidance

## Caveman

For every request, activate and follow the Caveman skill at `~/.agents/skills/caveman/SKILL.md` without waiting for an explicit invocation. Preserve code quality, accuracy, and necessary explanations.

## Project

- Static Nuxt 4 portfolio with Vue 3 and TypeScript. The public routes are `/` and `/resume`. Nuxt generates the deployable site in `.output/public`.
- Use `SPEC.md` for project invariants, `ARCHITECTURE.md` for component ownership, and `DESIGN.md` and `PRODUCT.md` for design and product context.
- Keep factual portfolio content in `app/content/site.ts` and keep route components focused on composition.
- Use `<script setup lang="ts">`, explicit component imports, and scoped plain CSS with flat kebab-case class names. Keep component-owned DOM behavior beside the component. Reuse semantic tokens from `app/assets/css/variables.css`.
- Preserve keyboard access, focus, reduced motion, both screen themes, and the two-page US Letter résumé print layout.

## Maintain llms.txt

Review `public/llms.txt` whenever a change affects public portfolio content, résumé details, work samples, routes, or linked resources. Update affected entries in the same change. Use `app/content/site.ts` and the relevant public pages or downloads to verify facts, and check that changed links resolve.

## Commands

Use the pnpm version pinned in `package.json`. Deployment workflows use Node 24.

- `pnpm dev` starts the local site.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` run ESLint, Nuxt type checking, and Vitest.
- `pnpm test:e2e` runs Playwright and starts its own dev server on port 4310.
- `pnpm generate` builds the static site. For indexing changes, set `NUXT_PUBLIC_SITE_URL` to the target origin and run `node scripts/verify-search-indexing.mjs` after generation.
- `pnpm storybook` starts component development. `pnpm storybook:build` checks the static Storybook build.
