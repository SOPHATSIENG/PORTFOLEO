# Phase 2. Split App.tsx while preserving the current appearance

[Overview](../../MIGRATION_PLAN.md) · [Structure](STRUCTURE.md)

## Implementation notes

The split and restyling were combined. There is no intermediate visual parity snapshot. The final browser checks covered all six navigation destinations and both CV links.

## Tasks

- [x] Extract the data arrays and shared motion variants first. Reconcile the separate social links in App.tsx and FloatingSocialBar.tsx before sharing them.
- [ ] Move each section into its own file with its existing styles. Keep menu state in Navigation, filtering in Projects, carousel timing in Testimonials and form state in Contact.
- [x] Move background and footer into components. Preserve listener, timer and animation cleanup. Keep the existing theme rules until the styling phase.
- [ ] Compare with baseline screenshots and verify direct links to #hero, #about, #education, #skills, #projects and #contact.

## Completion check

- [x] Run `npm run typecheck` and `npm run build` successfully.
- [ ] App.tsx assembles independent sections. Existing anchors, content and interactions still work, and screenshots match the baseline.

Previous [1. Record the baseline](01-baseline.md) · Next [3. Build the visual foundation](03-design-system.md)
