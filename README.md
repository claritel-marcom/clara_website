# Clara website

Marketing site for Clara Voice by Claritel.ai. Next.js 16 (App Router) with
Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
```

Visit `/style-guide` for a living render of every token in both themes.

## Homepage hero

`app/page.tsx` composes `components/site-header.tsx` and `components/hero.tsx`.
The header nav targets are `#` placeholders until those pages exist.

### The reactive background

`components/reactive-grid.tsx` draws the hero's field of tiles on a canvas.

It is a reproduction of the Spline scene kept at
[`docs/design/reactive_background.spline`](docs/design/reactive_background.spline),
**not** a load of that file. `@splinetool/runtime` refuses it:

> The Spline Runtime only accepts .splinecode files that are generated from
> Spline export panel. The .spline files are only meant to be used by the Editor.

A `.spline` file is the editor's project document. The runtime wants a
`.splinecode` produced by **Export → Code** in Spline, which is a different
artifact. So the scene was decoded (it is msgpackr with record extensions) and
its parameters rebuilt natively:

| Scene | Reproduced as |
| --- | --- |
| `grid` cloner, count `[40, 15, 1]`, 200-unit square cells | ~38px cells, column count held near 40 where there is room |
| Empty "Target" with a `Follow` event on `plane: "cursor"` | damped pointer tracked on `window` |
| `Conditional` → `Distance` test of 500 units (2.5 cells) | `RADIUS_IN_CELLS = 2.5`, smoothstep falloff |
| `Transition` in: 300ms, `cubic-bezier(0.687, -0.278, 0.58, 1)` | `RISE_MS`, `easeOutBack` for the overshoot |
| `Transition` out: ~500ms | `FALL_MS` |
| `pingpong-rewind`, 10s, `repeat: -1` | `AMBIENT_PERIOD_MS` |
| Perlin `randomness` drift | per-tile hashed seed and phase offset |
| `#3b3686` / `#15142c` / `#8a8bb6` / `#a0a3c0` | `PALETTES`, mapped onto the brand ramps per theme |

Rebuilding it rather than shipping the scene keeps roughly 1.3MB of runtime and
geometry off a landing page, and it reads the theme, so the field follows the
light/dark toggle. It also degrades properly: under `prefers-reduced-motion` it
paints one static frame and binds no listeners, it ignores `pointerType:
"touch"`, and an `IntersectionObserver` parks the render loop when the hero is
scrolled away or the tab is hidden.

**To use the real Spline scene instead**, export `scene.splinecode` from the
editor, then:

```bash
npm install @splinetool/react-spline @splinetool/runtime
```

and swap `<ReactiveGrid />` in `components/hero.tsx` for Spline's `<Spline
scene="..." />`. Keep the mask wrapper and the bottom fade — those belong to the
hero, not to the background. Budget for the bundle and keep a reduced-motion
fallback.

### Logos and `next/image`

The wordmarks are SVG, and `next/image` rejects SVG through its optimizer
unless `dangerouslyAllowSVG` is set — which would also permit SVG from any
configured remote host. The two `<Image>` tags in the header pass `unoptimized`
instead; vectors gain nothing from raster optimization.


## Theme

The written reference is [`docs/ui-style-guide.md`](docs/ui-style-guide.md),
extracted from the production Clara app. The code lives in two files.

| File | Holds |
| --- | --- |
| `app/theme.css` | Design tokens. Primitives, the semantic layer, and the Tailwind mapping. |
| `app/globals.css` | Base styles and the `.clara-*` component utilities. |

Tokens are arranged in three layers, and the order matters:

1. **Primitives** in `@theme static` — raw brand values such as `--color-brand-25`.
   These never change between themes.
2. **Semantic tokens** in `:root` and `.dark` — `--content-primary`,
   `--surface-background`, `--border-subdued` and so on. This is the only layer
   that flips.
3. **The Tailwind mapping** in `@theme inline`, which turns the semantic layer
   into utilities like `bg-surface-primary` and `text-content-secondary`.

Layer 3 uses `inline` on purpose. That keeps the `var()` reference in the
compiled CSS, which is what lets a single utility class change colour when
`.dark` is set on the document element.

**Build against layer 2.** Reach for a primitive only when no semantic token
fits.

### Three things that will surprise you

**Tailwind's stock palette is removed.** The first line of `@theme static` is
`--color-*: initial`, so `bg-emerald-500` and friends do not exist. Only brand
colours are reachable. Delete that line to get the defaults back.

**The neutral scale is inverted.** In this design system `neutral-100` is white
and `neutral-0` is black, the opposite of stock Tailwind. That matches the
Claritel system and the Clara app, so the vocabulary is shared across both
codebases.

**`@theme static` is deliberate.** Plain `@theme` drops any variable no utility
references, which would strip most of the ramps. `static` emits all of them, so
`var(--color-pink-50)` works from an inline style or from third-party code.

### Dark mode

Driven by a `dark` class on `<html>`, set before paint by an inline script in
`app/layout.tsx` so there is no flash. It reads `localStorage` first and falls
back to the system preference. `components/theme-toggle.tsx` flips it.

### Utilities

`.clara-brand-cta` is the signature button; it reads its height, padding,
font size and radius from `--cta-*` custom properties, so `clara-cta-hero`
can scale it up by setting those vars without depending on utility order. Also available: `clara-filters-btn`,
`clara-btn-outline`, `clara-icon-btn`, `clara-input`, `clara-card`,
`clara-sidebar`, `clara-header`, `clara-nav-item`, `clara-nav-item-active`,
`clara-badge`, `clara-avatar`, `clara-table-head`, `clara-table-row`,
`clara-eyebrow`, `clara-night-hero`, `clara-orb`, the metallic surfaces, and the
motion helpers. Every animation stops under `prefers-reduced-motion`.

Gradients are plain custom properties, so use them through an arbitrary value:

```jsx
<div className="bg-(image:--gradient-night-hero)" />
```

### Assets

Logos are in `public/logos`, icons in `public/icons`. See
[`public/README.md`](public/README.md) for which variant goes where.

Icons are Material Symbols Rounded, loaded from Google Fonts in
`app/layout.tsx` and wrapped by `components/icon.tsx`. That stylesheet is an
extra network request on first paint. If it costs too much on the landing page,
swap the handful of icons actually used for inline SVG.
