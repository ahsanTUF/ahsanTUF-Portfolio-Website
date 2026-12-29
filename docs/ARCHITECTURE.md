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

**Glitch text.** `GlitchText` renders its text once and copies it into `data-text`. `::before` and `::after` draw the cyan and magenta copies and animate `clip-path`. Their offset is `--glitch-amount`. `TextureOverlay` raises it in four steps with mouse speed and scrolling, and writes it only to headings on screen. Off-screen headings get a `glitch-idle` class that hides their ghost layers. Headings are collected once on load, so any added later need registering too.

**NPC.** 18 PNG frames swapped at 12 fps in a `requestAnimationFrame` loop, plus a duplicate image as the floor shadow. It is `position: fixed` at the right edge. Above 1024px, `<main>` keeps `$npc-gutter` of space clear for it; below that it is smaller and sits behind the text. Position and size are the `$npc-*` settings.

**Stacking.** Header 10010, menu 9000, NPC 50, light beam 40. The cursor sits on top at 999999.

## Known traps

**`overflow-x: hidden` breaks sticky positioning.** It turns an element into a scroll container, so a sticky child sticks to that instead of the page. Use `overflow-x: clip`, as `.appContainer` does.

**A sticky float cannot make text ripple around it as you scroll.** The browser wraps text around a float's original layout position; sticky only moves where it is painted. Sections with `overflow: hidden` also refuse to wrap around outside floats at all. That is why the NPC has a reserved gutter, which costs nothing per frame. The true liquid effect needs line widths recomputed in JavaScript while scrolling, so limit it to one short block if it is ever added.

**Framer Motion owns the menu's `transform`.** Adding a CSS `transition` on it makes the two fight, and the menu arrives late.

**Two media queries must stay opposites.** `global.scss` hides the native cursor exactly where `CustomCursor.module.scss` shows the custom one. If they drift apart, some visitors get no cursor.

Open problems are tracked in the [roadmap](ROADMAP.md).
