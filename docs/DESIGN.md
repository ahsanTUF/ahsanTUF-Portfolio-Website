# Design direction

**"The Shibuya Standard":** a chaotic but controlled cyber-PDA, drawn by hand and pasted on a wall.

![Target mockup](art/ref-mockup.png)

## References

| Reference | What to take from it |
| :-- | :-- |
| *Spider-Verse* | Halftone dots, misregistered colour, animation held on twos, panel cuts |
| *Arcane* (Jinx) | Neon scribbles over the frame, painterly grit, frantic hand-drawn accents |
| *NFS Unbound* | Hand-drawn effects bursting from a character on interaction |
| *Jet Set Radio*, Gorillaz Phase 1 | Thick rough outlines, flat cel colour, graffiti stickers |
| Y2K / Shibuya | CRT ticker, Japanese type, acid colour on black |

## Rules

1. **Hand-drawn beats generated.** The site says it is against AI slop, so its art should prove it.
2. **One loud thing per screen.** Everything else holds still so it can hit.
3. **Glitch is punctuation.** Use it on entry, hover and transitions, not constantly.
4. **Readable first.** Body text never glitches. Headings must be legible at a glance.
5. **Stepped, not smooth.** Character and effect motion runs at 8 to 12 drawings per second. Scrolling and the cursor stay at full frame rate.

## Colour

| Variable | Value | Appears as |
| :-- | :-- | :-- |
| `$acid-green` | `#b0d227` | Acid green |
| `$volcanic-orange` | `#42eb6d` | **Bright green**, despite the name |
| `$graffiti-teal` | `#4cd0d9` | Teal |
| `$hot-pink` | `#b71e51` | Deep pink |
| `$bg-black` | `#050505` | Near black |

The palette is deliberately green-led. The rust orange in the mockup is not used.

## Type

| Role | Font |
| :-- | :-- |
| Main headings | Rubik Glitch |
| Navigation and buttons | Protest Guerrilla |
| Body | Rajdhani |
| Logo, tags, terminal text | VT323 |

All are under the SIL Open Font License, which permits commercial use. License texts are in `public/assets/fonts/licenses/`.

## Layout

- **Header:** fixed on top, with logo and ticker.
- **Menu:** slides from the left beneath the header; its first item clears the header.
- **Content:** the page is the only vertical scroller. No nested scrollbars, no side scroll.
- **NPC:** leans against the right edge on every section, fully visible, never covering text.
