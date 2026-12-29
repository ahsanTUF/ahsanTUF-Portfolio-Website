# Roadmap

The site is being rebuilt around one idea, described in [Design](DESIGN.md). Each step is looked at and approved before the next one starts. The previous version is in the Git history at `3eccff5`.

## Steps

- [x] **1. Bare site:** colours, type, sizes, order, shorter text, phone layout. No effects on purpose
- [x] **2. The Garage:** a live tuning page for development only: sliders, layers, section order, presets, A/B, computer and phone side by side
- [ ] **3. Grime and underglow:** textures, a moving wall, paint or slime that falls properly. The Garage also gets the cost of each effect
- [ ] **4. Kinetic type:** headings that slam, stretch and roll, with thermal ghosting
- [ ] **5. Character, project cards, 3D strip:** including smaller wings and animated thumbnails, which replace the plain symbols
- [ ] **6. Phone polish**
- [ ] **7. Testing and documentation**

## Measurements

Headless Edge on an RTX 3070 laptop. Treat them as a comparison point, not a real-device score.

| Measure | First audit | Previous version | Step 1 |
| :-- | :-- | :-- | :-- |
| First load, uncached | 3.8 MB | 417 KB | 486 KB |
| JavaScript, gzipped | 105 KB | 94 KB | 69 KB |
| Scrolling at 4x CPU slowdown | about 31 fps | 60 fps | 75 fps |

The first load grew because of the two Saira font files, 215 KB together.

## Content still missing

- [ ] 3D pieces, to replace the work-in-progress strip
- [ ] A playable or downloadable game

## Ideas for later

- Hand-drawn wall or graffiti from Adobe Animate
- Character poses per section
- Sound toggle, off by default, using original audio
