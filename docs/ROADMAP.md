# Roadmap

First audited on 29 December 2026. Phases 1 and 2 were completed the same day.

## Where it stands

| Area | State |
| :-- | :-- |
| Shell, header, ticker, menu | Working |
| Home | Real copy, NPC in place |
| Portfolio | 2 videos, 1 reel, 4 tracks, 2 GitHub projects; 3D Art is a work-in-progress panel |
| About | Rewritten in ahsanTUF's own voice |
| Contact | Connected to Web3Forms and confirmed working. Six profiles linked |
| Mobile | Usable; NPC shows on Home only |

## Baseline measurements

Headless Edge on an RTX 3070 laptop. Treat them as a comparison point, not a real-device score.

| Measure | First audit | Now |
| :-- | :-- | :-- |
| First load, uncached | 3.8 MB, 60 requests | 417 KB, 16 requests |
| Scrolling at 4x CPU slowdown | about 31 fps | 60 fps |
| JavaScript, gzipped | 105 KB | 94 KB, plus 2.5 KB for the datamosh when needed |
| Background image | 1,400 KB | none, drawn live |
| NPC frames | 631 KB, 18 files | 38 KB, 1 file |

## Phase 1: Fix what is broken (done)

- [x] NPC pinned to the right edge on every section, no longer cropped
- [x] Scroll cost: glitch strength goes only to visible headings, in steps
- [x] Menu animated by one system, closes after a tap on mobile and with Escape
- [x] Headings no longer clip on phones or touch the header
- [x] Contact form keeps the message and says it is not connected
- [x] Reduced-motion support; native cursor hidden only where the custom one shows
- [x] Keyboard-accessible menu, linked form labels, one `<h1>`
- [x] Lint clean; `npm audit` reports no known vulnerabilities

## Phase 2: Optimize and clean up (done)

- [x] WebP images, self-hosted WOFF2 fonts
- [x] NPC animated in CSS from one strip of four drawings
- [x] Menu animated in CSS; Framer Motion and React Icons removed
- [x] Dead code, unused variables and unused public files removed
- [x] Lint and build run on GitHub for `master` and pull requests
- [x] Page description and social preview image

## Phase 3: Real content

- [x] Projects in one data file, which also builds the menu
- [x] Real videos, tracks and repositories, with a player
- [x] Real avatar, tools and skill level
- [x] Contact form service connected, with spam protection
- [x] Send a real test message through the live form
- [x] Instagram reels
- [ ] 3D pieces, to replace the work-in-progress panel
- [ ] A playable or downloadable game

## Phase 4: The insane part

Each item ships alone and must meet the [performance budget](../CONTRIBUTING.md#performance).

- [x] Live rooftop with aurora, glass planet, bubbles and a drifting car around a pixel city
- [x] Graffiti that sprays itself, on a wall visitors can paint on
- [ ] Hand-drawn graffiti or wall from Adobe Animate
- [x] Datamoshed slime panel for 3D Art
- [x] Glass project cards that datamosh on hover
- [x] Datamoshed gel slime and heavy glitch on every heading
- [x] Three kinds of wings on the NPC, and an explosion on click
- [ ] NPC reactions: look at cursor, idle variants, one pose per section
- [ ] Transitions between sections and into projects
- [ ] Sound toggle, off by default, using original audio
