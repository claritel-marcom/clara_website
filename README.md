# Clara website

Marketing site for Clara Voice by Claritel.ai. Next.js 16 (App Router) with
Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
```

Visit `/style-guide` for a living render of every token in both themes.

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

`.clara-brand-cta` is the signature button. Also available: `clara-filters-btn`,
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
