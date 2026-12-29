# Roadmap

Audited 29 December 2026 at commit `4f71675`, which is also the version live on Vercel.

## Where it stands

| Area | State |
| :-- | :-- |
| Shell, header, ticker, menu | Working, with bugs below |
| Home | Real copy; NPC cropped on desktop |
| Portfolio | Layout only: 9 placeholder cards, nothing opens |
| About | Placeholder image, stats and skills |
| Contact | Form sends nothing; 4 social links go nowhere |
| Mobile | Usable, with clipping and menu bugs |

## Baseline measurements

Headless Edge on an RTX 3070 laptop. Treat them as a comparison point, not a real-device score.

| Measure | Now | After the change |
| :-- | :-- | :-- |
| First load, uncached | 3.8 MB, 60 requests | |
| Scrolling at 4x CPU slowdown | about 31 fps | 60 fps without the body-level glitch variable |
| JavaScript, gzipped | 105 KB | 66 KB without Framer Motion |
| Background texture | 1,400 KB | about 193 KB as WebP |
| NPC frames | 631 KB, 18 files | about 56 KB: 5 unique files, as lossless WebP |

## Phase 1: Fix what is broken

- [ ] NPC scrolls away: use `overflow-x: clip` on `.appContainer`
- [ ] NPC cropped at the right edge: its image is 765px wide in a 400px box
- [ ] Scroll cost: stop writing `--glitch-amount` to `<body>` each frame
- [ ] Menu animated by both CSS and Framer Motion
- [ ] Menu stays open over the page after tapping a link on mobile
- [ ] Contact heading clipped on phones; Home heading touches the header around 900px
- [ ] Contact form reloads the page and loses the message
- [ ] No reduced-motion support; native cursor hidden even where no custom cursor shows
- [ ] Portfolio menu toggle is a `<div>`, so it can't be reached by keyboard
- [ ] Form fields lack names and linked labels; page has four `<h1>` elements
- [ ] 5 lint errors
- [ ] `npm audit`: 19 advisories, mostly in build tools

## Phase 2: Optimize and clean up

- [ ] Convert textures and NPC frames to WebP, fonts to WOFF2
- [ ] Self-host Orbitron and Rajdhani, or drop Orbitron, which is unused
- [ ] Pause the NPC loop off-screen and in hidden tabs
- [ ] Replace Framer Motion in the menu with CSS
- [ ] Rename `$volcanic-orange`, which is green
- [ ] Remove dead code: `WrappingSpacer`, `.characterOverlay`, `.heroSection`, `#gooey`, unused imports, duplicate variables
- [ ] Remove unused files from `public/`, including the 4.5 MB `.eps` and 1.5 MB `.jpg`
- [ ] Move `sass` to `devDependencies`; drop `react-icons` if still unused
- [ ] Add CI for lint and build
- [ ] Add meta description, social preview image

## Phase 3: Real content

- [ ] Move projects into one data file
- [ ] Real pieces with thumbnails, video, audio and playable or downloadable games
- [ ] Project detail view
- [ ] Working contact form with spam protection, real social links
- [ ] Real About image, stats and tools

## Phase 4: The insane part

Each item ships alone and must meet the [performance budget](../CONTRIBUTING.md#performance).

- [ ] Wall scene: concrete, graffiti and the NPC leaning on it, as in the mockup
- [ ] Halftone and misregistered-ink treatment for cards and headings
- [ ] Hand-drawn effects around the NPC on hover and click
- [ ] NPC reactions: look at cursor, idle variants, one pose per section
- [ ] Comic-panel transitions between sections and into projects
- [ ] Spray-paint reveal for section headings
- [ ] Sound toggle, off by default, using original audio
- [ ] Optional WebGL layer, loaded late and only on capable devices

## Open decisions

- NPC: reserved gutter, or liquid text in one block? See [Architecture](ARCHITECTURE.md#known-traps).
