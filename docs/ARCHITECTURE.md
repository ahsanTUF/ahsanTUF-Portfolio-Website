# Architecture

A single-page React app. Projects come from `src/data/projects.js`; other text lives in the section components. There is no router or backend. The contact form posts to [Web3Forms](https://web3forms.com), which forwards it by email.

```text
src/
  main.jsx              Entry
  App.jsx               Shell; owns the menu state and arranges the sections
  config.js             Social links and contact form key
  data/                 Projects and categories, news ticker
  look/
    schema.js           Every setting and layer: defaults and limits
    look.json           What differs from the defaults; written by the Garage
    look.js             Checks a look and turns it into CSS variables
    store.js            The look the page is wearing right now
    Layer.jsx           Shows something only while its layer is on
    screen.js           The width where the phone layout starts
  components/
    ui/                 Building blocks: Section, Heading, Button, Decal, SpecSheet
    Shell/              Header, side menu, bottom bar
    Sections/           One file per section, listed in index.js
    Projects/           Cards, covers and the player dialog
    Character/          The ahsanTUF character
    Cursor/             Custom cursor
  garage/               Tuning page, development only
  styles/
    global.scss         Fonts, reset, accents
    _tools.scss         Mixins: screen sizes, loud lettering, decal shape
garage.html             Page of the Garage; not part of the build
public/                 Copied to the deployed site as is
```

## How it works

**Look.** Each entry in `schema.js` becomes a CSS variable of the same name, so `hero-size` is `var(--hero-size)`. Changes are kept in `look.json`: under `values`, or under `phone` for narrow screens only. Phones follow the main value unless the setting has a phone value of its own. Wrong types fall back to the default and numbers outside the limits are pulled back in, so a bad file can't break the page.

**Layers.** Anything decorative is a layer: it can be on everywhere, on computers only, on phones only, or off. It declares its name and settings in a `layer.js` in its own folder, is listed in `LAYERS` in `schema.js`, and is drawn inside `<Layer id="...">`. The Garage then shows its switch and sliders by itself. If a layer crashes it disappears and the page carries on. `--<id>-on` is 1 or 0 in CSS, for space that is only needed while the layer is there.

**Garage.** `npm run garage` opens `garage.html`, which shows the real site in two frames, one as wide as a computer and one as wide as a phone, and sends them the look being worked on. Saving goes through the Vite plugin in `garage/server.js`, which can only write `look.json` and `garage/presets/`. Unsaved work is kept in the browser. None of it is in the build, because that starts from `index.html`.

**Sections.** `Sections/index.js` lists every section with its name, accent and component; the menu and the bottom bar are built from the same list. `look.json` sets the order and hides sections. One missing from the order still shows, at the end. Categories in `projects.js` become sections by themselves.

**Two layouts.** Above 1024px there is a fixed header with a side menu, and the character stands at the right edge with space reserved for him. Opening the menu gives `<main>` a left margin, so content narrows instead of being pushed off-screen. At 1024px and below there is a bottom bar instead of the menu, projects swipe sideways, and the character appears on Home only. The bottom bar hides while a form field is focused, to make room for the keyboard.

**Headline.** Sized in `cqi`, a percentage of its own column, so it fits with the menu open, on any screen.

**Accents.** A section sets `data-accent`, and everything inside uses `var(--accent)`.

**Projects.** Each item has a `type`. `video`, `audio` and `instagram` open `ProjectViewer`, a native `<dialog>`; `link` opens a new tab. The player exists only while the dialog is open, so nothing loads until asked and closing always stops playback. To add a type, add an entry to `PLAYERS` in `ProjectViewer.jsx` and `ACTIONS` in `ProjectCard.jsx`. A project without a picture shows a plain symbol; `focus` says which part of a picture must stay visible when it is cropped.

**Character.** Four drawings in one WebP strip, stepped through with CSS at 12 fps.

**Stacking.** Cursor 100, header and bottom bar 30, menu 20, character 10. Dialogs are always above everything, so the native cursor returns there.

## Known traps

**`overflow-x: hidden` breaks sticky positioning.** It turns an element into a scroll container, so a sticky child sticks to that instead of the page. Use `overflow-x: clip`, as `main` does.

**The menu stays in the page when closed.** It is hidden with `visibility` and `inert`, so keyboard users don't tab into it.

**The 1024px limit is written in four places.** `look/screen.js`, `styles/_tools.scss`, and the cursor queries in `global.scss` (hides the native one) and `Cursor.module.scss` (hides ours). If they drift apart, some visitors get no cursor or half of each layout.

**Japanese text needs its characters in the font.** `NotoSansJP-subset.woff2` holds only those in the ticker. New ones fall back to a system font until the subset is rebuilt.

Open problems are tracked in the [roadmap](ROADMAP.md).
