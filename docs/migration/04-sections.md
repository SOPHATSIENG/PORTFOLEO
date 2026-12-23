# Phase 4. Migrate the rest of the page

[Overview](../../MIGRATION_PLAN.md) · [Structure](STRUCTURE.md)

## Implementation notes

Seven projects remain. Removed the duplicate Nissaet demo from the e-commerce card and an unrelated chat repository from the Figma card. Weather and inventory use local icons. Testimonials use manual controls.

## Tasks

- [x] Use a readable About layout, a compact Education timeline and grouped skill icons. Keep technology names visible without hover.
- [ ] Make Nissaet the first project. Use consistent image proportions and a responsive one-, two- and three-column grid. Preserve All (7), Full-stack (3), Frontend (3) and Design (1). Check demo and repository destinations individually.
- [x] Keep testimonials with accessible controls. Preserve contact labels, validation, sending, success, error and retry behavior. Keep both CV links pointing to /cv-sieng-sophat.pdf.
- [x] Add subtle motion after layouts work. Respect reduced motion in CSS, Framer Motion, canvas and automatic text or slide changes. Show the headline immediately. Defer a welcome animation and certificate gallery until there is a clear need and real content.

## Completion check

- [x] Run `npm run typecheck` and `npm run build` successfully.
- [x] Every section uses the new design. All seven projects are reachable and reduced motion, contact feedback and CV links work.

Previous [3. Build the visual foundation](03-design-system.md) · Next [5. Verify and release](05-release.md)
