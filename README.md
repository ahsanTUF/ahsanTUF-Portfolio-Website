# ahsanTUF: Portfolio

A Shibuya-punk, Y2K-glitch portfolio for visuals, sound and games. It aims to feel like a 2D animated frame rather than a web page, without dropping one.

**Live:** [ahsantuf-portfolio.vercel.app](https://ahsantuf-portfolio.vercel.app)

> **Status: work in progress.** The shell and visual style exist. Portfolio pieces, the contact form and social links are still placeholders. See the [roadmap](docs/ROADMAP.md).

![Target mockup](docs/art/ref-mockup.png)

*Target look, not a screenshot of the current site.*

## Stack

| Concern | Choice |
| :-- | :-- |
| UI | React 19 |
| Build | Vite 7 |
| Styling | SCSS Modules, with shared settings in `src/styles/variables.scss` |
| Motion | CSS keyframes and transitions; Framer Motion for the menu |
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
| `npm run lint` | ESLint |

## Documentation

- [Contributing](CONTRIBUTING.md): coding rules, performance budget, checks
- [Architecture](docs/ARCHITECTURE.md): how the app fits together, and its known traps
- [Design](docs/DESIGN.md): visual direction and motion language
- [Roadmap](docs/ROADMAP.md): current state, known issues, what comes next
- [NPC prompts](docs/art/NPC_PROMPTS.md): character art prompts
- [Archive](docs/archive/): historical notes, not current guidance

## License

Source code is [MIT](LICENSE). The license does **not** cover the artwork, the character, the ahsanTUF name and logo, or third-party fonts and textures, which stay under their owners' terms.
