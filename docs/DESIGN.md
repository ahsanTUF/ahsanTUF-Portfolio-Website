# Design direction

**"The Shibuya Standard":** Y2K gloss and Shibuya street punk in one picture, chaotic but controlled. Pixel art is one ingredient, not the style.

![Target mockup](art/ref-mockup.png)

## References

| Reference | What to take from it |
| :-- | :-- |
| *Spider-Verse* | Misregistered colour, torn frames, animation held on twos |
| *Arcane* (Jinx) | Neon scribbles over the frame, painterly grit, frantic hand-drawn accents |
| *NFS Unbound* | Hand-drawn wings, smoke and lightning bursting from a character or car |
| *Jet Set Radio*, Gorillaz Phase 1 | Thick rough outlines, flat cel colour, graffiti stickers |
| Y2K / Shibuya punk | Chrome, sparkles, Japanese signs, torn posters, acid colour on black |
| Frutiger Aero | Gloss, glass panels, bubbles, aurora, light rings |
| Datamoshing | Slime and pictures that rot into the wrong pixels and colours |
| Pixel art | Only the city, the dinosaur, the logo and a few project covers |

## Rules

1. **Hand-drawn beats generated.** The site says it is against AI slop, so its art should prove it.
2. **One loud thing per screen.** Everything else holds still so it can hit.
3. **Not a comic book.** No halftone dots, starbursts or speech-bubble lettering. Think game screen, spray paint and slime.
4. **Readable first.** Body text never glitches. Slime sits on top of and under letters, not across them, and a torn heading recovers within half a second.
5. **Stepped, not smooth.** Character and effect motion runs at 8 to 12 drawings per second. Scrolling and the cursor stay at full frame rate.

## Voice

Text is written the way ahsanTUF writes: earnest, literal, explaining things. No terminal jargon (`SYSTEM ONLINE`), no taglines, no marketing words, and only true facts.

## Colour

| Variable | Value | Appears as |
| :-- | :-- | :-- |
| `$acid-green` | `#b0d227` | Acid green |
| `$toxic-green` | `#42eb6d` | Bright green |
| `$graffiti-teal` | `#4cd0d9` | Teal |
| `$hot-pink` | `#b71e51` | Deep pink |
| `$glitch-pink` | `#ff24da` | Hot pink, in glitches and slime |
| `$bg-black` | `#050505` | Near black |

The palette is deliberately green-led. The rust orange in the mockup is not used.

## Type

| Role | Font |
| :-- | :-- |
| Main headings, burning words, graffiti | Rubik Wet Paint |
| Navigation and buttons | Protest Guerrilla |
| Body | Rajdhani |
| Handwriting, tags | Sedgwick Ave Display |
| Japanese | DotGothic16 (subset) |
| Logo, tags, terminal text | VT323 |

All are under the SIL Open Font License, which permits commercial use. License texts are in `public/assets/fonts/licenses/`.

## Layout

- **Surfaces:** the `gel`, `glass` and `stage` mixins in `mixins.scss` make glossy buttons, glass panels and lit section backgrounds. Use them instead of flat boxes.
- **Project cards:** glass panels showing the real cover. On hover the cover datamoshes and hand-drawn electricity comes off the card.
- **Header:** fixed on top, with logo and ticker.
- **Section tops:** slime runs off the edge and reaches for the pointer.
- **Menu:** slides from the left beneath the header; its first item clears the header.
- **Content:** the page is the only vertical scroller. No nested scrollbars, no side scroll.
- **NPC:** leans against the right edge on every section, fully visible, never covering text. On hover he grows wings, a different kind each time: scribbled feathers, glass butterfly or slime bat. He explodes when pressed.
