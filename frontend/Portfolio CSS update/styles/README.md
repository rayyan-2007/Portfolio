# styles/ (how the CSS is organised)

`index.css` imports every file in this order. **Order matters.** Keep `effects.css` last.

| File | What it styles |
|---|---|
| `themes.css` | Colours only. Each theme is a set of CSS variables. |
| `base.css` | Reset, page background, fonts, headings, focus ring |
| `ui.css` | Reusable parts: glass cards, mouse spotlight, buttons, tags, icons, reveal on scroll, section titles, form fields |
| `nav.css` | Top bar, logo, mobile menu, scroll progress |
| `hero.css` | Hero, profile card, floating chips, orbs, tech marquee |
| `about.css` | About section and the "how my apps work" card |
| `skills.css` | Skills cards |
| `projects.css` | Featured PageTurn card, screenshot gallery, other projects |
| `journey.css` | Experience and education |
| `contact.css` | Contact info cards and form |
| `footer.css` | Footer and server status dot |
| `theme-panel.css` | The Appearance panel |
| `lightbox.css` | Screenshot viewer |
| `admin.css` | The `/#admin` messages page |
| `effects.css` | Particles, cursor light, 3D tilt, and the Glow / Glass / Aurora / Motion settings |

Each file keeps its own `@keyframes` and its own `@media` (mobile) rules at the bottom.

## How to add a new theme
1. Copy a block in `themes.css` and change the colours.
2. Add it to `THEMES` in `src/data.js`.

## How to add a new section
1. Make `styles/mysection.css`.
2. Add `@import "./mysection.css";` in `index.css`, before `effects.css`.
