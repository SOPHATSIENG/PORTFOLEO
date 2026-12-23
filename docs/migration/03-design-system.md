# Phase 3. Build the visual foundation

[Overview](../../MIGRATION_PLAN.md) · [Structure](STRUCTURE.md)

## Implementation notes

All sections moved together, so the final stylesheet includes Tailwind Preflight. The new hero uses an original canvas landscape, with the portrait in About. The lockfile is updated locally.

## Tasks

- [ ] Run `npm install -D tailwindcss@4 @tailwindcss/vite@4`. Register the Tailwind plugin alongside react() in vite.config.ts. Commit the updated lockfile.
- [ ] Initially import Tailwind theme and utilities without Preflight to limit changes to legacy elements. Define shared background, surface, text, accent, type scale and spacing values in theme.css.
- [ ] Move theme rules out of App.tsx. Remove broad !important overrides and selectors matching inline style strings as each section migrates. Check the remaining sections after each removal.
- [ ] Build Navigation and Hero first. Try a dark navy background, violet and cyan accents, a clear developer headline, a portrait and prominent View Projects and Download CV actions. Stack on mobile. Review this screen before applying the design elsewhere.

## Completion check

- [x] Run `npm run typecheck` and `npm run build` successfully.
- [x] The navigation and hero work on mobile and desktop. The remaining sections still render correctly with the new CSS.

Previous [2. Split App.tsx while preserving the current appearance](02-restructure.md) · Next [4. Migrate the rest of the page](04-sections.md)
