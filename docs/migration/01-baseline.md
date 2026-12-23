# Phase 1. Record the baseline

[Overview](../../MIGRATION_PLAN.md) · [Structure](STRUCTURE.md)

## Implementation notes

Started from a0f6aed on portfolio-redesign. Captured the original site and reference at 390, 768 and 1440 px in .cache. The reference uses a scenic hero and floating navigation. The original portfolio overflowed by 15 and 11 px at the smaller widths. The CV downloads correctly, but TODO.md describes a sample. Confirm the PDF content before publishing.

## Tasks

- [x] Create a redesign branch and record the starting commit. Save current screenshots at 390, 768 and 1440 px widths.
- [x] Compare the reference at the same widths. Record navigation behavior, heading scale, spacing, project layouts and motion. Use original copy and assets.
- [ ] Inventory all seven projects, their screenshots and links. Confirm the PDF is the intended CV because TODO.md describes a sample. Use the current site as the content baseline where TODO.md differs.

## Completion check

- [x] Run `npm run typecheck` and `npm run build` successfully.
- [ ] The current site and reference are documented at three widths, and the content inventory identifies any missing or sample material.

Next [2. Split App.tsx while preserving the current appearance](02-restructure.md)
