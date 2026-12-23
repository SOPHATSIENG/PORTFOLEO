# Target project structure

[Migration overview](../../MIGRATION_PLAN.md) · [Phase 2 tasks](02-restructure.md)

This tree describes the planned layout. Keep the current public asset names so existing links continue to work.


```text
public/                          Keep existing image and PDF paths
src/
  main.tsx                       Mount React and import global styles
  App.tsx                        Compose the page in display order
  components/
    Navigation.tsx
    DynamicBackground.tsx        Includes Particles
    FloatingSocialBar.tsx
    ScrollToTop.tsx
    SectionDivider.tsx
    ProjectCard.tsx
    Footer.tsx
  sections/
    Hero.tsx
    About.tsx
    Education.tsx
    Skills.tsx
    Projects.tsx
    Testimonials.tsx
    Contact.tsx
  data/
    profile.ts                   Identity, CV path and shared social links
    projects.ts                  Projects and filter categories
    skills.ts                    Skill types, skill blocks and soft skills
    education.ts
    testimonials.ts
  motion/
    variants.ts                  Shared entrance and stagger effects
  styles/
    theme.css                    Design tokens and base styles
  index.css                      Tailwind imports and global accessibility rules
```

## Where to make changes

| Current location | Destination | What moves |
| --- | --- | --- |
| App.tsx content arrays | data/ | Profile, skills, projects, education and testimonials |
| App.tsx animation constants | motion/variants.ts | Reusable motion settings |
| App.tsx page sections | sections/ | Markup, local state and event handlers |
| ProjectsSection | sections/Projects.tsx and components/ProjectCard.tsx | The section filters projects and passes each visible project to a card |
| App.tsx theme and index.css | styles/theme.css and index.css | Shared tokens, global styles and accessibility rules |
| Existing components/ | components/ | Keep the three existing helpers and reuse shared profile links |

Keep index.html, package.json, package-lock.json, tsconfig.json and vite.config.ts at the project root. Import index.css once in main.tsx. Keep data independent of the sections that display it.
