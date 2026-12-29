# Contributing

Rules for anyone, human or AI, changing this codebase. The look is described in [docs/DESIGN.md](docs/DESIGN.md).

## Principles

1. **Small and robust.** Change as little as possible for the most effect. Edit files; don't rewrite them unless there is no smaller fix.
2. **Diagnose first.** Find the root cause before changing anything. Don't replace an engine because one effect is slow.
3. **Tweakable.** Colours and shared sizes are settings in `src/look/schema.js`, not numbers inside components, so the Garage can change them.
4. **Modular.** One job per component. An effect must be removable without breaking layout, so each one is a [layer](docs/ARCHITECTURE.md#how-it-works).
5. **Always a working fallback.** Content must stay readable with every effect turned off.
6. **Discuss big changes first.** Agree on the approach before adding a feature, a dependency or a new layout mechanism.

## Report facts, not confidence

- Never claim something is fixed without checking the build **and** looking at the result in a browser.
- Never leave stubs such as `// ... rest of code` in a file.
- After moving a component, check its imports in both the old and new location.
- If a check was skipped or failed, say so.

## Performance

Optimization comes first: an effect that misses the budget gets simplified or cut.

| Budget | Target |
| :-- | :-- |
| Scrolling, desktop at 4x CPU slowdown | 60 fps |
| First load, total transfer | under 800 KB |
| JavaScript, gzipped | under 100 KB |
| Any single image | under 250 KB |

These are targets. For current measurements see the [roadmap](docs/ROADMAP.md).

- **Animate `transform` and `opacity`.** Avoid animating `margin`, `width`, `filter` or `clip-path` on large elements.
- **Never write a CSS variable to `<body>` or `:root` every frame.** It restyles every element that inherits it. Write it to the element that needs it.
- **Stop what nobody can see.** Pause loops that are off-screen or in a hidden tab.
- **Pause Protocol.** During a heavy layout transition, switch expensive effects off instead of animating both. A static slide at 60 fps beats an animated one at 7.
- **Never wait for the graphics card.** Compile shaders in the background and share one WebGL context; browsers allow only a few.
- **Ship web formats.** WOFF2 for fonts, WebP or AVIF for images. Source files (`.eps`, mockups) never go in `public/`, because everything there is deployed.

## Accessibility

- Honour `prefers-reduced-motion`: no glitching, shaking or looping motion.
- Everything clickable is an `<a>` or a `<button>` and works from the keyboard.
- Form fields have a `name` and a linked `<label>`.
- Hide the native cursor only where the custom one is showing.

## Before you commit

```bash
npm run lint
npm test
npm run build
```

Then look at the page at roughly 390, 900 and 1440 px wide, with the menu open and closed, and on a phone held sideways. Pushing to `master` may deploy to production, so use a branch for anything unfinished.

Write commit messages in the imperative, one change per commit: `Fix NPC cropping on desktop`.

## Adding fonts or art

Confirm the license allows web embedding **and** redistribution, since this repository contains the files. Record the source and license in the pull request.
