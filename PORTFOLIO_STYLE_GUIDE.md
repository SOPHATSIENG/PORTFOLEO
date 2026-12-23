# Portfolio style guide

Use this guide to carry the portfolio’s typography, glass surfaces, layout and motion into another project. The section notes describe the current implementation. The CSS starter uses portable class names so you can reuse the look without copying the React components.

## Choose what to reuse

| If you need | Start with | Source |
| --- | --- | --- |
| A landing page | Night sky, oversized name, availability badge and two actions | [Hero](src/sections/Hero.tsx) |
| A résumé or personal site | Portrait, vertical timeline and logo badges | [Base theme](src/styles/theme.css) |
| A gallery | Glass tabs, white preview cards and detail dialogs | [Portfolio CSS](src/styles/portfolio.css) |
| A contact page | Light waves, translucent panels and underlined fields | [Contact](src/sections/Contact.tsx) |
| The full experience | Dark opening, folder links, zoom transition, light gallery and footer | [App](src/App.tsx) and [Projects](src/sections/Projects.tsx) |

The fixed navigation stays dark across both themes. The opening uses white type against navy. The gallery switches to dark ink against pale blue and lavender. Keep screenshots on opaque white cards for clarity. Let the background show through the surrounding controls and text panels.

## Foundation

### Color roles

| Role | Dark sections | Light sections |
| --- | --- | --- |
| Base | `#080c1b` | `#fafafa` under the wave gradient |
| Main text | `#ffffff` | `#101735` for Contact, `#101117` for Projects |
| Supporting text | `#b5bed7` | `#40527a` |
| Icon and link accent | `#babefc` | `#164cc2` |
| Hairline divider | `#ffffff21` | `#164cc22b` |
| Heading period | `#9389ff` | `#2864ed` |
| Primary action | Violet gradient from `#566ff3` to `#7253dc` | Blue glass with `#102e82` text |

Use mint `#75f3cc` for the availability dot. In eight-digit hex colors, the final two digits control opacity. Keep the alpha values when copying the gradients.

### Type and spacing

Use **Plus Jakarta Sans Variable** with a sans-serif fallback. The variable font supports the intermediate weights used here.

| Element | Font size | Weight | Other settings |
| --- | --- | --- | --- |
| Hero name | `clamp(42px, 8.8vw, 136px)` | 800 | Line height 1.19, tracking −0.055em |
| Hero role | `clamp(17px, 2vw, 28px)` | 650 | Location at 450, tracking −0.035em |
| Section heading | `clamp(36px, 5vw, 64px)` | 760 | Line height 1.15, tracking −0.055em, 36px below |
| Card heading | 21px | 700 | Tracking −0.03em |
| Body copy | 16px at default root size | 400 | Line height 1.8 in standard sections |
| Buttons and links | 14px | 650 | Icon gap 0.58rem |
| Skill labels | 13px | Inherited | 22px logo, 5px × 10px padding |

Center standard sections at `min(1120px, 88%)`. Use `clamp(60px, 7vw, 105px)` vertical padding and a 1px divider. Common gaps are 8px between badges, 12px between actions, 20px between skill cards, 26px between contact cards and 48px between portrait and bio. Reserve full width for immersive scenes and horizontal galleries.

## Portable CSS starter

Load the font separately. Apply `.night` or `.day` to the outer section, `.content` to an inner wrapper, and the surface classes to individual components. The starter includes an opaque fallback for browsers without backdrop blur.

```css
.portfolio {
  font-family: "Plus Jakarta Sans Variable", sans-serif;
  --blue: #2864ed;
  --ink: #102e82;
  --radius: 26px;
}
.portfolio *, .portfolio *::before, .portfolio *::after {
  box-sizing: border-box;
}
.night {
  color-scheme: dark;
  color: white;
  background: #080c1b;
  --muted: #b5bed7;
  --line: #ffffff21;
}
.day {
  color-scheme: light;
  color: #101735;
  background: linear-gradient(120deg, #e7efff, #fbfcff 40%, #efeaff 72%, #e2f4ff);
  --muted: #40527a;
  --line: #164cc22b;
}
.content {
  width: min(1120px, 88%);
  margin-inline: auto;
  padding-block: clamp(60px, 7vw, 105px);
}
.section-title {
  margin: 0 0 36px;
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -0.055em;
}
.section-title::after { content: "."; color: #9389ff; }
.day .section-title::after { color: var(--blue); }
.dark-pill {
  padding: 5px;
  color: white;
  border-radius: 999px;
  border: 1px solid #e4efff38;
  background: #111b33;
  box-shadow: inset 0 1px 0 #ffffff38, 0 10px 32px #03082130;
}
.glass-panel {
  padding: clamp(22px, 3vw, 40px);
  border: 1px solid #ffffffde;
  border-radius: var(--radius);
  background: #f7f9ff;
  box-shadow: inset 0 1px 2px white, inset 0 -2px 6px #9ab2ee24,
    0 0 0 1px #6983c322, 0 14px 36px #314b981a;
}
@supports (backdrop-filter: blur(1px)) {
  .dark-pill {
    background: linear-gradient(165deg, #46567466, #17203933 48%, #839ecc26), #0c142bbf;
    backdrop-filter: blur(24px) saturate(170%);
  }
  .glass-panel {
    background: linear-gradient(125deg, #ffffffbc, #f4f6ffc2 52%, #e1edff94);
    backdrop-filter: blur(9px) saturate(135%);
  }
}
.glass-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  min-height: 44px;
  border: 0;
  border-radius: 999px;
  color: var(--ink);
  font: 700 14px/1.4 "Plus Jakarta Sans Variable", sans-serif;
  cursor: pointer;
  background: radial-gradient(80% 60% at 25% 0%, #ffffffb3, transparent),
    linear-gradient(120deg, #b6d8ffcc, #c7caffb8 58%, #b5dcffcc);
  box-shadow: inset 0 1px 2px white, inset 0 -2px 4px #6688ea42,
    0 0 0 1px #668cec80, 0 3px 9px #3c63b92b;
}
.glass-action:is(:hover, :focus-visible) {
  background: linear-gradient(120deg, #a6d4ff, #bbc2ff 58%, #aedfff);
}
.glass-action:focus-visible { outline: 3px solid #164cc2; outline-offset: 3px; }
.line-field {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 10px 0;
  font: inherit;
  font-size: 16px;
  color: #101735;
  background: transparent;
  border: 0;
  border-bottom: 1px solid #7889af;
  border-radius: 0;
}
.line-field:focus {
  outline: none;
  border-color: #2059d9;
  box-shadow: inset 0 -2px #2059d9;
}
```

### Example composition

```html
<main class="portfolio">
  <section class="day">
    <div class="content">
      <h2 class="section-title">Get in touch</h2>
      <div class="glass-panel">
        <label for="message">Message</label>
        <textarea class="line-field" id="message" rows="4"></textarea>
        <button class="glass-action" type="button">Preview message</button>
      </div>
    </div>
  </section>
</main>
```

This example demonstrates the styling only. Connect the button to your own application logic. The gradient supplies the color layer. The moving lines come from the separate canvas component described below.

## Section-by-section reference

### 1. Floating navigation

[Navigation.tsx](src/components/Navigation.tsx) · [theme.css](src/styles/theme.css)

- Fix the dark glass pill 26px from the top, centered horizontally, at z-index 10. Reserve 78px of document scroll padding for anchors.
- Each desktop link is 88 × 56px with a 20px icon. Reveal the 11px label on selection, hover and keyboard focus. Move the icon up 8px to make room.
- The selected link uses a translucent inner pill. Combine a bright upper-left reflection, cool lower-right reflection and inset shadows. Mouse movement positions a 150 × 82px radial highlight using `--shine`.
- Move the selection with a shared Framer Motion layout ID. Spring stiffness is 430 and damping is 31. A 460ms animation stretches the highlight to 116% width and 89% height before it settles.
- At 720px and below, center the floating dark glass bar 10px above the bottom safe area. Reserve 90px plus the bottom safe area for the hero links and footer. Use the desktop glass finish and 56px tall targets. Show all six icons, with a label for the active section and keyboard focus.
- Portfolio in the navigation targets `#folders`. The hero’s View projects button targets `#projects` directly.

### 2. Hero

[Hero.tsx](src/sections/Hero.tsx) · [DynamicBackground.tsx](src/components/DynamicBackground.tsx)

Use a centered, isolated grid with a minimum height of 100svh. Stack a mint status dot and availability pill, the name, the role and two actions. The primary action uses a 115° violet gradient. The CV action uses dark translucent glass. Anchor social links and the scroll cue 36px above the bottom edge.

Paint the sky, hills and foreground on separate canvases. During a full hero scroll the sky translates 48%, hills 22%, and the foreground stays in place. The scene adds 36 stars, two meteors and 20 fireflies. Fade the bottom into the body background starting at 81% of the hero height.

The name rises over 950ms, staggered by 160ms per word. The role types in 32 steps over 1.6s after a 550ms delay. Buttons appear at 950ms and 1.1s. Adjust the step count and mobile heading size for a longer name or role.

### 3. About

[About.tsx](src/sections/About.tsx) · [SectionDivider.tsx](src/components/SectionDivider.tsx)

Use a 1fr / 1.6fr grid at the Tailwind md breakpoint. Stack the portrait above the text on narrow screens. Crop the portrait to 4:5, cap its width at 340px or 95% of its column, and use `160px 160px 24px 24px` corners. A soft 65px violet shadow separates the portrait from the dark surface. Follow the heading with two short paragraphs and a contact action.

### 4. Education

[Education.tsx](src/sections/Education.tsx) · [Education data](src/data/education.ts)

Group education and skills over the same dark contour background. Build each timeline entry with a 1px lavender left border, a 9px circular marker, 24px left padding and 36px bottom padding. Use a 1fr / 3fr date-and-description grid from md upward. Stack the date, title, school and achievements below md.

### 5. Skills and tools

[Skills.tsx](src/sections/Skills.tsx) · [Skill data](src/data/skills.ts) · [Logo sources](public/skills/LICENSE.txt)

- Use two equal columns from md upward, a 20px gap, 28px card padding and 24px corners. The dark card gradient runs from `#171e39ba` to `#101427be` at 130°.
- Pair a category icon with the heading. Wrap logo badges with an 8px gap and 20px of space above them. Give each badge a subtle white tint, a fine border and a 9px radius.
- Load the 28 local logos from [public/skills](public/skills). Use empty alt text beside the visible name. Inspect SVG viewBox padding at 22px. The MySQL dolphin uses a cropped viewBox and a brighter stroke. Several black marks use a white filter for contrast.
- Keep the soft skills in a separate wrapping row below the cards. When replacing logos, review the asset license and retain attribution.

### 6. Portfolio folders

[PortfolioFolder.tsx](src/components/PortfolioFolder.tsx) · [folders.css](src/styles/folders.css)

Place two folders in the first row and center the third below. Each uses a 5:4 aspect ratio, 400px maximum column width and 950px perspective. The large row gap of 105–150px leaves room for raised sheets. For a different folder count, revisit the last-child placement rule.

Layer [the back](public/folder-back.svg), four preview sheets, [the front](public/folder-front.svg), a count, label and ellipsis. On hover or keyboard focus, fan sheets from −6° to +7° and tilt the front −18°. The reveal follows viewport entry through 85%, beginning 52px lower at 92% scale. Below 721px, use one column and show the first fan by default.

### 7. Portfolio transition and waves

[PortfolioIntro.tsx](src/components/PortfolioIntro.tsx) · [ProjectBackground.tsx](src/components/ProjectBackground.tsx) · [portfolio.css](src/styles/portfolio.css)

The intro wrapper is `calc(100dvh + 145svh)` tall with a negative 100dvh bottom margin. Its sticky stage fills the viewport. Keep the overlap and pointer release together so the incoming gallery is usable.

| Scroll progress | Effect |
| --- | --- |
| 8%, 46%, 67%, 88% | Scale the PORTFOLIO title to 1×, 4.25×, 12× and 34× |
| 8% to 88% | Rotate from 0° to −8° |
| 58% to 78% | Fade in a pale wash |
| 74% to 98% | Release pointer events at 74% and fade out the stage |

Use one continuous background from the gallery through the footer. The canvas stays sticky behind the content. Its curves are sampled every 10px horizontally, with rows 16px apart and every fifth line emphasized. The pointer bends nearby lines within a radius of 220–430px. Reuse the last frame during scrolling and resume 100ms after scrolling stops. Disable interactivity on the dark learning background.

### 8. Portfolio tabs and gallery

[Projects.tsx](src/sections/Projects.tsx) · [useProjectScroll.ts](src/motion/useProjectScroll.ts) · [ProjectCard.tsx](src/components/ProjectCard.tsx)

- Center a 38–64px heading with no final period. Set the tab bar to `min(94%, 490px)`, 5px padding, a translucent white-blue gradient and 5px blur. Use three equal tabs with a minimum height of 46px. The shared selection spring uses stiffness 340 and damping 32.
- Below 481px, stack each icon above its label and increase tab height to 50px. Retain left/right arrows, Home and End for keyboard navigation.
- Use opaque white cards, 20px corners, 18–25px padding and a width of `clamp(340px, 26vw, 588px)`. Crop images to 2:1 with top alignment and 13px corners. Clamp descriptions to two lines. Align Details at the bottom.
- When the content fits vertically, map vertical travel to the horizontal overflow distance. Keep the tabs below the navigation. When the content is too tall or reduced motion is active, allow manual horizontal scrolling with snap points. Keep both arrow controls available when there is overflow.
- Use the light glass action for Details, arrows, Live demo and Prototype. Give Code a paler secondary gradient. The native dialog is at most 620px wide and 88dvh tall, with 22px corners, 24px padding and a dark, blurred backdrop. Only render links that exist.

### 9. Photo collage

[PhotoCollage.tsx](src/sections/PhotoCollage.tsx) · [Photo positions](src/data/photos.ts) · [photos.css](src/styles/photos.css)

Use a 220svh section with a sticky 100svh stage. The first viewport brings the cluster into view, scaling from 65% to 100%. The remaining travel enlarges and disperses nine photos. Use each photo’s order to stagger its finish between 36% and 100% of that remaining travel. Each fades in the last 32% of its own movement. Reversing the scroll reconstructs the cluster.

Store center X, center Y and width as percentages. Use separate start and end poses for portrait screens at aspect ratios of 1:1 or narrower. Keep the 4:5 crop and replace the sample photography before publishing. For a single photo, remove the order calculation that divides by the photo count minus one.

### 10. Contact and footer

[Contact.tsx](src/sections/Contact.tsx) · [Profile data](src/data/profile.ts) · [Footer.tsx](src/components/Footer.tsx)

Center the heading and introduction with 38px before the card grid. Use a 0.9fr / 1.1fr split at 860px and above. Both panels share the light glass finish.

- **Find me** uses 36px brand icons, a bold name, a 13px detail line and a trailing arrow. Separate rows with 1px rules. Let long email addresses wrap. Use a download icon for the CV.
- **Send a message** uses 14px labels and 16px input text. Place Name and Email side by side from 560px. Use a four-row message area and a full-width glass submit button. Keep labels visible when typing.
- **Field states** use transparent backgrounds and only a bottom border. Focus changes the line to blue and adds an inset 2px stroke. Preserve a distinct keyboard focus outline on links and buttons.
- **Footer** uses the shared content width, 32px vertical padding, dynamic year and name on the left and a round back-to-top action on the right. Keep the wave background continuous.

## Motion and scrolling

[App.tsx](src/App.tsx) · [motion.css](src/styles/motion.css) · [Motion variants](src/motion/variants.ts)

| Interaction | Current behavior |
| --- | --- |
| Wheel scrolling | Lenis with automatic animation frames and lerp 0.072. Clear momentum on direction changes and before anchor or carousel clicks. |
| Touch and nested content | Keep native touch scrolling. Let dialogs and overflowing textareas scroll independently. |
| Standard headings | Reveal once from 16px below with opacity 0 to 1 in 450ms. |
| Portrait, bio, timeline, skill cards and contact form | Where CSS view timelines are supported, start at 12% opacity, 46px lower and 96% scale. Finish by 45% entry, or 62% for even skill cards. |
| Hover | Lift standard buttons and tags by 4px and cards by 6px on hover-capable devices. |
| Reduced motion | Disable decorative transitions, intro zoom and carousel pinning. Keep the photo stage in normal flow. |

For a new project, start with native scrolling. Add one Lenis instance at the application root if you want the same wheel glide. Destroy it and remove listeners on unmount. Keep the project hook, photo stage and reveal effects driven by the same page scroll position. If changing the navigation height, check anchor padding, negative scroll margins and sticky offsets together.

## Responsive checks

| Width or condition | Layout to verify |
| --- | --- |
| 480px and below | Stacked tab labels and icons. Check the longest label. |
| Below 560px | Name and Email stack. |
| 720px and below | Six-link glass bar, single folder column, one project card per track width, 13.6vw hero name. |
| 768px and above with default Tailwind md | About, Skills and Education switch to their desktop grids. |
| 860px and above | Contact cards sit side by side. |
| Short desktop windows | Project cards remain reachable without trapping vertical scroll. |
| Portrait aspect ratio | Photo positions use the mobile pose data independently of width. |

## Moving the style to another project

1. **Choose a starting point.** For a different framework, use the CSS starter and recreate the section markup. For the same stack, consult [package.json](package.json) and the lockfile. The current setup uses React 19, TypeScript, Vite 7, Tailwind CSS 4, Framer Motion 12, Lenis 1.3, React Icons 5 and Fontsource Variable.
2. **Load styles in order.** [index.css](src/index.css) imports the font, Tailwind, theme, motion, portfolio, folders and photos. Keep the Tailwind source path aligned with the new source directory. Scope global selectors such as nav, canvas, h2 and button when integrating into an existing app.
3. **Copy the required assets.** Check [public](public) for the portrait, CV, folder artwork, logos, screenshots and photos. Paths beginning with a slash assume deployment at the domain root. Adjust them for a subdirectory deployment.
4. **Replace project-specific data.** Review [src/data](src/data), hero and bio copy, social profiles, CV, navigation IDs and project URLs. Configure your own form endpoint in Contact before sending a test message. Update the title, metadata and favicon in [index.html](index.html).
5. **Verify interactions.** Test anchor jumps during scrolling, reverse scrolling, tab keys, dialog closing, mobile navigation focus, text wrapping, reduced motion, form validation and the back-to-top control. Check light and dark surfaces with keyboard focus visible.
6. **Build and inspect.** In this repository run `npm run typecheck` and `npm run build`. Preview at 390px, 768px, 1280px and 1920px, including a short landscape viewport. Confirm that only the project track scrolls horizontally and that no fixed element covers a control.

Relative source links work when this file stays at the repository root. The CSS starter and design values remain usable when copied separately.
