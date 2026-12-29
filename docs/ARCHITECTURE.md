# Architecture

A single-page React app. Projects come from `src/data/projects.js`; other text lives in the section components. There is no router or backend. The contact form posts to [Web3Forms](https://web3forms.com), which forwards it by email.

```text
src/
  main.jsx              Entry; loads global styles
  config.js             Social links and contact form key
  data/projects.js      Portfolio categories and items; also builds the menu
  data/ticker.js        News in the header
  App.jsx               Shell; owns the menu state
  lib/                  Shared by every canvas: clock, mounting, WebGL, gel, ink strokes, glitch, colours
  components/
    PixelWorld/         The rooftop behind everything: sky, pixel city, car, wall, spray paint
    Fx/                 Slime edges, wings, flames and lightning
    Header/             Logo, hamburger, news ticker
    Navigation/         Slide-out menu
    Sections/           Home, Portfolio, About, Contact
    Projects/           Project cards and the player dialog
    Datamosh/           Work-in-progress panel and its WebGL engine
    Visuals/            NPC, glitch text, burning text, tape, cursor
  styles/
    variables.scss      Every tweakable setting
    mixins.scss         Shared layout and text mixins
    global.scss         Fonts and reset
public/                 Copied to the deployed site as is
```

## How it works

**Menu and layout.** `App` holds `isMenuOpen`. On screens wider than 768px, opening the menu gives `<main>` a left margin of `$menu-width`, so content narrows ("squish") instead of being pushed off-screen. On smaller screens the menu covers the page.

**One clock.** `lib/motion.js` drives every 2D canvas at 12 drawings a second. Canvases take turns within a small time budget per frame, so many at once don't make scrolling stutter, and the clock stops when nothing is on screen. While a project is open, `focusMotion` lets only the canvases inside the dialog move. The clock also keeps one number, *chaos* (0 to 1), raised by fast mouse movement, scrolling and clicks. Effects read it to decide how badly to glitch.

**Canvases.** `mountCanvas` in `lib/canvas.js` handles what every canvas needs: its resolution, drawing only on screen, rebuilding after a resize, one still frame for reduced motion, and cleanup. A new effect only supplies `create(ctx, width, height, scale)` returning `{ draw(frame), destroy() }`.

**Slime.** `Fx/drips.js` moves the drops, and each caller draws them as flat shapes. `lib/gel.js` then gives those shapes gloss, refraction and an ink line in a shader, and datamoshes them: some blocks stop updating and drag old pixels along, with their colour channels swapped. All slime on the page shares one WebGL context, because browsers allow only a few.

**WebGL.** `lib/gl.js` holds the helpers. There are three contexts: sky, slime and the datamosh panel. Shaders compile in the background; check `isReady()` before running one, or the page freezes until it is done. Without WebGL the slime is drawn flat, the sky becomes pixel art (`sky.js`) and the panel uses CSS.

**Pause Protocol.** Toggling the menu calls `pauseMotion(450)`, which freezes all 2D canvases while the layout moves.

**Rooftop.** Two stacked canvases. The back one is `aero.js`, a shader that draws the aurora, planet, light trails and bubbles around the pixel city from `city.js`. The front one is drawn by `world.js`: `car.js`, `wall.js`, `spray.js`, slime, floor reflection. `graffiti.js` lists what gets sprayed; a new piece is one function returning a canvas, so hand-drawn images work too. Visitors can spray with the mouse held down, or tap on touch screens. Painting never starts on text, controls or anything inside a `data-solid` section, so mark new opaque sections with it.

**Glitch text.** `GlitchText` measures its real letters, repaints them on a canvas exactly on top with an ink outline, then adds colour ghosts, torn slices and slime. The real text stays underneath for screen readers, search and selection, and is only made transparent once the canvas is ready.

**Bursts.** `FxBurst` draws wings, flames or lightning around its parent, using the strokes in `lib/ink.js`. The wings come in three styles, one per hover; add another to `STYLES` in `wingsPainter.js`.

**NPC.** Four drawings in one WebP strip, stepped through with CSS `background-position` at 12 fps. An invisible button over him sets off `FxBurst` effects. It is `position: fixed` at the right edge. Above 1024px, `<main>` keeps `$npc-gutter` of space clear for it; below that it is smaller and sits behind the text. Position and size are the `$npc-*` settings.

**Projects.** Each item has a `type`. `video`, `audio` and `instagram` open `ProjectViewer`, a native `<dialog>`; `link` opens a new tab. The player exists only while the dialog is open, so videos, SoundCloud and Instagram load nothing until asked, and closing always stops playback. To add a type, add an entry to `PLAYERS` in `ProjectViewer.jsx` and `ACTIONS` in `ProjectCard.jsx`. `ProjectCover` shows the real image and datamoshes it on hover; items without an image use a moving pixel drawing from `pixelScenes.js`.

**Datamosh.** `DatamoshPanel` loads `engine.js` when it comes within 400px of the screen and runs it at 12 fps only while visible. `scene.js` draws a clean 3D render, `shaders.js` then builds each frame by moving blocks of the previous one. With reduced motion it draws one still frame. If WebGL is missing, slow or crashes, a CSS version underneath shows instead.

**Stacking.** Header 10010, menu 9000, NPC 50, rooftop -1. The cursor sits on top at 999999, except over dialogs, which the browser always draws highest. The native cursor returns there.

## Known traps

**`overflow-x: hidden` breaks sticky positioning.** It turns an element into a scroll container, so a sticky child sticks to that instead of the page. Use `overflow-x: clip`, as `.appContainer` does.

**A sticky float cannot make text ripple around it as you scroll.** The browser wraps text around a float's original layout position; sticky only moves where it is painted. Sections with `overflow: hidden` also refuse to wrap around outside floats at all. That is why the NPC has a reserved gutter, which costs nothing per frame. The true liquid effect needs line widths recomputed in JavaScript while scrolling, so limit it to one short block if it is ever added.

**The menu stays in the page when closed.** It is hidden with `visibility` and `inert`, so keyboard users don't tab into it.

**Two media queries must stay opposites.** `global.scss` hides the native cursor exactly where `CustomCursor.module.scss` shows the custom one. If they drift apart, some visitors get no cursor.

**Japanese text needs its characters in the font.** `DotGothic16-subset.woff2` holds only the characters in use. New ones fall back to a system font until the subset is rebuilt.

Open problems are tracked in the [roadmap](ROADMAP.md).
