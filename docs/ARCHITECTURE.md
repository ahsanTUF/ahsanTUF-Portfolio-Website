# Architecture

A single-page React app. All content is hard-coded in the section components; there is no router, backend or data layer.

```text
src/
  main.jsx              Entry; loads global styles
  App.jsx               Shell; owns menu and "resizing" state
  components/
    Header/             Logo, hamburger, news ticker
    Navigation/         Slide-out menu (Framer Motion)
    Sections/           Home, Portfolio, About, Contact
    Visuals/            NPC, glitch text, cursor, overlays, SVG filters
  styles/
    variables.scss      Every tweakable setting
    mixins.scss         Shared layout and text mixins
    global.scss         Fonts, reset, glitch-text effect
public/                 Copied to the deployed site as is
```

## How it works

**Menu and layout.** `App` holds `isMenuOpen`. On screens wider than 768px, opening the menu gives `<main>` a left margin of `$menu-width`, so content narrows ("squish") instead of being pushed off-screen. On smaller screens the menu covers the page.

**Pause Protocol.** Each toggle adds a `resizing` class to `<main>` for 450ms, which hides the glitch layers while the layout moves.

**Glitch text.** `GlitchText` renders its text once and copies it into `data-text`. `::before` and `::after` draw the cyan and magenta copies and animate `clip-path`. Their offset is `--glitch-amount`, which `TextureOverlay` raises with mouse speed and scrolling.

**NPC.** 18 PNG frames swapped at 12 fps in a `requestAnimationFrame` loop, plus a duplicate image as the floor shadow. Above 1024px it is a sticky right float with `shape-outside`; below that it is `position: fixed`.

**Stacking.** Header 10010, menu 9000, NPC 50, light beam 40. The cursor sits on top at 999999.

## Known traps

**`overflow-x: hidden` breaks sticky positioning.** It turns an element into a scroll container, so a sticky child sticks to that instead of the page. This is why the NPC scrolls away. `overflow-x: clip` prevents side scroll without this effect.

**A sticky float cannot make text ripple around it as you scroll.** The browser wraps text around a float's original layout position; sticky only moves where it is painted. Sections with `overflow: hidden` also refuse to wrap around outside floats at all. The two workable options are:

1. Reserve a gutter beside the NPC, at no per-frame cost. **Recommended.**
2. Recompute line widths in JavaScript while scrolling. This gives the true liquid effect but costs layout work every frame, so limit it to one short block.

**The menu is animated twice.** Framer Motion sets `transform` each frame while `Menu.module.scss` also has a CSS `transition` on `transform`. They fight, and the menu arrives late.

Open problems are tracked in the [roadmap](ROADMAP.md).
