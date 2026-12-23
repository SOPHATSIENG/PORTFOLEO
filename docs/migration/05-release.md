# Phase 5. Verify and release

[Overview](../../MIGRATION_PLAN.md) · [Structure](STRUCTURE.md)

## Implementation notes

Local production preview passed at 390, 768 and 1440 px with no horizontal overflow. Chrome checked keyboard menu navigation, anchors, filters, testimonials, both CV downloads, loaded images and mocked form responses (offline, HTTP 500 and success). Live mail delivery, external destinations, performance profiling and deployment remain unverified.

## Tasks

- [ ] Run `npm run preview` after the production build. Test the three baseline widths, keyboard navigation, visible focus, mobile menu, anchor offsets, filters, external links, CV downloads and reduced motion.
- [x] Mock successful, failed and offline form requests. Verify failed submissions preserve the message. Avoid sending test mail to the live inbox without approval.
- [ ] Check console errors, missing assets and mobile performance against the baseline. Remove obsolete CSS and unused imports after visual review.
- [ ] Review a preview deployment before switching production. Keep the last working deployment available for rollback. If a critical flow fails, restore it and fix the issue on the branch.

## Completion check

- [x] Run `npm run typecheck` and `npm run build` successfully.
- [ ] The production build and preview pass the checklist, and the previous deployment is recorded for rollback.

Previous [4. Migrate the rest of the page](04-sections.md) · [Return to the overview](../../MIGRATION_PLAN.md)
