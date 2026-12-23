# Sieng Sophat portfolio migration

Redesign the existing single-page portfolio in place. Use [Eka Wahyu’s portfolio](https://ekawahyu-portofolio.vercel.app/) as a visual reference while keeping Sophat’s content, identity and URLs. The proposed layouts below need a side-by-side browser review. The public bundles alone do not establish the exact design.

## Stack decisions

| Layer | Decision | Reason |
| --- | --- | --- |
| Foundation | Keep React 19, strict TypeScript and Vite 7 | The current app already supports components, local state and static builds. |
| Styling | Add Tailwind CSS 4 and @tailwindcss/vite 4 | Use utilities for layouts and breakpoints. Keep CSS variables for colors, spacing and typography. |
| Animation | Keep Framer Motion and CSS | Use one library for entry, scroll and interaction effects. Avoid adding AOS or GSAP for overlapping features. |
| Icons | Keep React Icons | Existing brand and interface icons cover the current sections. |
| Content | Keep typed local data | Seven projects and a personal profile are easy to maintain in Git. Consider Supabase only if editing without redeploying becomes a requirement. |
| Contact | Keep Formspree | Preserve the existing endpoint, fields and feedback states. |
| Hosting | Recommend Vercel preview and static deployment | Build with npm run build and serve dist. Keep the existing host if preferred. |

## Current status

Implemented locally on `portfolio-redesign` from `a0f6aed`. The component split and visual changes shipped together in the working tree. The original phase checklists below distinguish completed checks from skipped intermediate steps. See each phase for details.

Run `npm run dev` for development. TypeScript, production build and local Chrome interaction checks passed. Before publishing, confirm the CV, testimonials and external links, then review a hosted preview.

## Migration checklist

Start with the [target folder structure and file mapping](docs/migration/STRUCTURE.md). Open each phase for its tasks and completion checks. Mark a phase complete here once its checks pass.

- [ ] [1. Record the baseline](docs/migration/01-baseline.md)
- [ ] [2. Split App.tsx while preserving the current appearance](docs/migration/02-restructure.md)
- [ ] [3. Build the visual foundation](docs/migration/03-design-system.md)
- [ ] [4. Migrate the rest of the page](docs/migration/04-sections.md)
- [ ] [5. Verify and release](docs/migration/05-release.md)

Use one reviewable commit per phase. Run `npm run typecheck` and `npm run build` after each phase. Fix regressions before moving on.

## Original first milestone

Deliver a working preview of the redesigned navigation and hero with the rest of the site still functional. Approve typography, contrast, spacing and mobile behavior here before redesigning the remaining sections.
