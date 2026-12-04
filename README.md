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

The hero is a permanent night section in both themes, because the Spline scene
behind it is authored dark. `dark` on the hero and header wrappers re-points
the design system's semantic tokens for those subtrees, which is why the copy
can still be written against `text-content-brand` and friends.

### The Spline background

`components/spline-scene.tsx` loads `public/spline/reactive_background.spline`
through `@splinetool/runtime`. It is the editor file as supplied — no
`.splinecode` export involved.

Two things about that are easy to get wrong:

**The runtime's warning is only a warning.** Given a `.spline` URL it logs:

> The Spline Runtime only accepts .splinecode files that are generated from
> Spline export panel. The .spline files are only meant to be used by the Editor.

That is a `console.warn`, not a rejection. The load proceeds, the editor
document parses, and the runtime migrates its schema on the way in (`updating
from 115 to 136`). The scene resolves to ~1200 objects — `Target`,
`Rectangle Clones`, `Clone 0…N`.

**It fetches wasm from a CDN unless told otherwise.** Left alone the runtime
pulls `bevel.wasm` from Spline's CDN, which fails behind a restrictive network
and adds a third-party dependency to the hero. The `wasmPath` constructor
option points it at our own copy:

```ts
new Application(canvas, { wasmPath: "/spline" });
```

`public/spline/` therefore holds the scene plus `bevel.wasm` and `bevel.js`
(~420KB total). Only bevel is needed; the runtime's physics, navmesh, boolean
and hana-ui wasm are not fetched by this scene.

### Cost and fallbacks

The runtime is the heaviest thing on the page — roughly 70 JS chunks plus the
wasm — so it is kept off the critical path:

- loaded only on the client, via `await import("@splinetool/runtime")`
- never loaded under `prefers-reduced-motion`
- `app.stop()` / `app.play()` driven by an `IntersectionObserver` and
  `visibilitychange`, so it stops rendering off screen or in a hidden tab
- `app.dispose()` on unmount

`public/spline/poster.jpg` (32KB, a frame captured from the scene itself)
sits behind the canvas. It holds the first paint, the reduced-motion case and
any load failure; the canvas fades in over it once the scene is ready.

If the scene proves too heavy on low-end phones, the cheapest fix is to gate
the import on a width media query and let the poster serve small screens.

### Logos and `next/image`

The wordmarks are SVG, and `next/image` rejects SVG through its optimizer
unless `dangerouslyAllowSVG` is set — which would also permit SVG from any
configured remote host. The header's `<Image>` passes `unoptimized` instead;
vectors gain nothing from raster optimization. The header always uses the
on-dark wordmark, since it sits over the dark scene in both themes.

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
