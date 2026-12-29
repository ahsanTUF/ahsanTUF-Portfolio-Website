# Design direction

**A car meet under a bridge at night.** Dirty at rest, lit when you focus on it, hot when it moves.

The site is being built in steps, so parts of this are not there yet. The [roadmap](ROADMAP.md) says which. The drawing in [art/ref-mockup.png](art/ref-mockup.png) belongs to an earlier direction.

## Rules

1. **Type first.** The lettering is the picture. Everything else supports it.
2. **One loud thing per screen.** The rest holds still so it can hit.
3. **Glow comes from underneath.** Like underglow on a car: on the thing in focus, not on everything.
4. **Hot, not broken.** Fast motion leaves soft thermal colours behind. No blocks, no low resolution, no torn body text.
5. **Hand-drawn beats generated.** The site says it is against AI slop, so its art should prove it.
6. **Readable first.** Content works with every effect turned off.

Tried and dropped: mixing several styles, Frutiger Aero, pixel art, comic-book effects, wings bigger than the character.

## Voice

Plain and short. Say what a thing is and stop. No jokes that need explaining, no taglines, no marketing words, and only true facts. The quote and the "Striving to" lines on Home are ahsanTUF's own words and stay as they are.

## Colour

| Setting | Value | Used for |
| :-- | :-- | :-- |
| `asphalt` | `#0b0c0a` | Background |
| `concrete` | `#1d1f1b` | Panels, form fields |
| `bone` | `#e6e3d6` | Text |
| `neon` | `#5cff2e` | Main accent, buttons |
| `blue` | `#3f7bff` | Accent |
| `orange` | `#e0662b` | Accent, logo |
| `olive` | `#8a9050` | Quiet accent |

Each section has one accent. Buttons and labels are flat decals cut at the same angle as the lettering.

## Type

| Role | Font |
| :-- | :-- |
| Headlines, labels, body | Saira, one variable font from narrow to very wide |
| Logo | Sedgwick Ave Display |
| Japanese | Noto Sans JP (subset) |

All are under the SIL Open Font License, which permits commercial use. License texts are in `public/assets/fonts/licenses/`.

## Layout

- **Desktop:** the first project in a category is large, the others smaller beside it. The character stands at the right edge and never covers text.
- **Phone:** made for one thumb. Navigation at the bottom, projects swiped sideways, no fixed header.
- **3D Art:** a slim strip after the finished work, until there are pieces to show.
- **Scrolling:** the page is the only vertical scroller, with no nested scrollbars and no side scroll of the page itself.
