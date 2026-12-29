# ahsanTUF: Portfolio

A portfolio for visuals, sound and games, with the look of a 90s neon tuner car meet: black, dirty and lit from underneath.

**Live:** [ahsantuf-portfolio.vercel.app](https://ahsantuf-portfolio.vercel.app)

> **Status: being rebuilt.** The plain layout is in place; textures, glow and motion come next. See the [roadmap](docs/ROADMAP.md).

![Home page: a wide slanted headline on black, a green button, and the ahsanTUF character leaning on the right edge](public/social-preview.jpg)

## Stack

| Concern | Choice |
| :-- | :-- |
| UI | React 19 |
| Build | Vite 7 |
| Styling | SCSS Modules, using CSS variables generated from `src/look/` |
| Hosting | Vercel |

## Run it locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/ahsanTUF/ahsanTUF-Portfolio-Website.git
cd ahsanTUF-Portfolio-Website
npm install
npm run dev
```

| Command | Purpose |
| :-- | :-- |
| `npm run dev` | Development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run garage` | Development server with the Garage, a page for tuning the look live |
| `npm run lint` | ESLint |
| `npm test` | Tests for the look settings and the Garage |

## Change the content

| To change | Edit |
| :-- | :-- |
| Projects and categories | `src/data/projects.js` |
| Social links, contact form key | `src/config.js` |
| Colours, sizes, section order, what is switched on | The Garage: `npm run garage` |
| News ticker | `src/data/ticker.js` |

## Documentation

- [Contributing](CONTRIBUTING.md): coding rules, performance budget, checks
- [Architecture](docs/ARCHITECTURE.md): how the app fits together, and its known traps
- [Design](docs/DESIGN.md): visual direction, colour, type and layout
- [Roadmap](docs/ROADMAP.md): current state, known issues, what comes next
- [NPC prompts](docs/art/NPC_PROMPTS.md): character art prompts
- [Archive](docs/archive/): historical notes, not current guidance

## License

Source code is [MIT](LICENSE). The license does **not** cover the videos, music, covers, artwork, the character, the ahsanTUF name and logo, or third-party fonts and textures, which stay under their owners' terms.
