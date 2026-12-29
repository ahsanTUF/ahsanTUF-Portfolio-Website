# Roadmap

First audited on 29 December 2026. Phase 1 was completed the same day.

## Where it stands

| Area | State |
| :-- | :-- |
| Shell, header, ticker, menu | Working |
| Home | Real copy, NPC in place |
| Portfolio | Layout only: 9 placeholder cards, nothing opens |
| About | Placeholder image, stats and skills |
| Contact | Form is not connected and says so; only GitHub is linked |
| Mobile | Usable; NPC shows on Home only |

## Baseline measurements

Headless Edge on an RTX 3070 laptop. Treat them as a comparison point, not a real-device score.

| Measure | Now | After the change |
| :-- | :-- | :-- |
| First load, uncached | 3.8 MB, 60 requests | |
| Scrolling at 4x CPU slowdown | 60 fps (was about 31) | Done |
| JavaScript, gzipped | 105 KB | 66 KB without Framer Motion |
| Background texture | 1,400 KB | about 193 KB as WebP |
| NPC frames | 631 KB, 18 files | about 56 KB: 5 unique files, as lossless WebP |

## Phase 1: Fix what is broken (done)

- [x] NPC pinned to the right edge on every section, no longer cropped
- [x] Scroll cost: glitch strength goes only to visible headings, in steps
- [x] Menu animated by one system, closes after a tap on mobile and with Escape
- [x] Headings no longer clip on phones or touch the header
- [x] Contact form keeps the message and says it is not connected
- [x] Reduced-motion support; native cursor hidden only where the custom one shows
- [x] Keyboard-accessible menu, linked form labels, one `<h1>`
- [x] Lint clean; `npm audit` reports no known vulnerabilities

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
- [ ] Contact form service with spam protection; remaining social links (`SOCIAL_LINKS` in `Contact.jsx`)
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
