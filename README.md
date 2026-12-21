# EXP.RALLY

A landing page, price page and demo checkout for an imaginary rally-streaming
service. React 19 and Vite, styled with Sass, animated with Motion.

## Getting started

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

| Script            | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server on http://localhost:5173 |
| `npm run build`   | Production build into `dist/`       |
| `npm run preview` | Serves the production build         |
| `npm run lint`    | ESLint                              |
| `npm run format`  | Prettier, writing fixes             |
| `npm test`        | Vitest, once                        |

Netlify builds and hosts the site (`netlify.toml`). `.env` holds public
build settings and is committed on purpose; it has no secrets.

## Where things live

- `src/components/`: one component per file. The pages are `Main` (landing),
  `Price`, `Payment` (checkout) and `NotFound`; `Price`, `Payment` and
  `NotFound` are lazy-loaded in `App.jsx`.
- `src/content/`: all user-facing text and lists (copy, plans, perks,
  reviews). Components map over these instead of hard-coding content.
- `src/utils/`: routes, section names, the reveal animation and shared
  easing, and the hero image helpers.
- `src/styles/`: one stylesheet per component, loaded by `main.scss`.

## Styling conventions

- **Design tokens** live in `src/styles/_theme.scss` as CSS custom
  properties on `:root`: colours, the type scale, weights, radii, borders,
  skews, motion and layout widths. Use a token whenever one fits. A value only
  one component uses stays in that component; once a second component needs
  it, add a token. Lighter or transparent versions of a colour are derived
  from its token, e.g.
  `color-mix(in srgb, var(--color-navy) 75%, transparent)`.
- **Breakpoints** are Sass variables and mixins (`md`, `lg`) in
  `_viewport.scss`, because media queries can't read custom properties. When
  JavaScript needs one (an image's `sizes` attribute), import it from
  `tokens.module.scss`, which exports Sass values to JS.
- **Mixins** for declaration groups shared by several components are in
  `_mixins.scss`.
- **No inline styles.** Switch a class or a data attribute instead. Plan
  cards use `data-accent` (set from `accent` in `content/plans.js`), and the
  theme maps it to `--accent-color`. The one exception is a single custom
  property for a value only JavaScript knows, e.g. `--loader-duration` or
  `--placeholder-image`.
- **Livery stripes**: the yellow, white and red stripes are a `.livery-stripes`
  element with three `.stripe` children (`_helper.scss`). The skew is on the
  group, so each stripe's own `transform` stays free for animation.

## Animation

- The app is wrapped in `<LazyMotion features={domAnimation} strict>`, which
  only ships the features the site uses. `strict` makes a full `motion.*`
  component throw, so always use `m.*` from `motion/react-m`.
- Scroll-in entrances use `reveal()` from `src/utils/reveal.js`, spread onto an
  `m.*` element: `<m.h2 {...reveal({ delay: 80 })}>`. Delays are in
  milliseconds; `STAGGER_MS` spaces out lists.
- `MotionConfig reducedMotion="user"` turns transform animations off for
  people who ask for reduced motion.

## Hero images

The rally photos in `src/assets/hero/` are pre-resized to the widths in
`src/utils/heroImageWidths.js` and encoded as AVIF and WebP. To regenerate them
from full-size originals:

```bash
npm install --no-save sharp
node scripts/hero-images.js src/assets/hero path/to/car1.jpeg path/to/car2.jpeg
```

The script also prints a tiny blurred placeholder for each image as a data
URL. Paste it into the matching entry in `src/utils/heroImages.js`.
