# Clara App — UI Style Guide (extracted from production)

> **Source:** live CSS of **https://clara.claritel.ai** (Clara Voice by Claritel.ai), read from the browser on **2026-12-04**: `:root` / `.dark` custom properties, the app's own `.clara-*` classes, and computed styles of rendered components (Admin → Dashboard, Users). Light and dark mode were both sampled.
> **Stack:** Next.js + Tailwind v4 + shadcn/ui (`data-slot`, `data-sidebar`), Sonner toasts, Material Symbols Rounded icons.
> **Relationship to [brand-colors.md](brand-colors.md):** the semantic tokens (content / surface / border, brand + brand-secondary ramps) are the same values as **Claritel Design System v1.0**. Clara adds **extra ramps (pink, orange, cyan)**, **lavender gradients**, a **"metallic" surface system**, and **motion utilities**. Those additions are documented here.

---

## 1. Typography

| Role | Family | Size / line-height | Weight | Notes |
|---|---|---|---|---|
| Body default | **Roboto** | 16 / 24 | 400 | `--font-roboto`; fallbacks `system-ui, -apple-system, "Segoe UI", sans-serif` |
| Page title (H1) | Roboto | 20 / 30 | 700 | letter-spacing `0.1px`; light `#2D2D5F` (brand-10), dark `#F2F2F3` |
| Page subtitle | Roboto | 11 / 11 | 400 | `--content-secondary` |
| Button label | Roboto | 14 / 20 | 500 | primary CTA |
| Compact control (search, filter) | Roboto | 13 / 19.5 | 400–500 | |
| Table cell | Roboto | 13 / 19.5 | 400 | name/primary cell 600, `#23223A` light |
| Table header / sidebar group label | Roboto | 11 / 16.5 | 600 | **UPPERCASE**, letter-spacing `0.6px` |
| Badge / chip | Roboto | 12 / 16 | 500 | |
| Avatar initials | Roboto | 12 | 600 | `#F7F7FF` |
| Mono | **Roboto Mono** | — | 400 | `--font-roboto-mono` (IDs, code) |

**Loaded weights:** Roboto 400 / 500 / 700, Roboto Mono 400 (Google Fonts).

**Type scale available (Tailwind tokens):** xs 12 · sm 14 · base 16 · lg 18 · xl 20 · 2xl 24 · 3xl 30 · 4xl 36 · 5xl 48 · 6xl 60 px. In practice the app runs small: **11 / 12 / 13 / 14 / 20**.

**Tracking tokens:** tight `-0.025em` · normal `0` · wide `0.025em` · wider `0.05em` · widest `0.1em`.

### Icons
**Material Symbols Rounded** (variable font, ligature names such as `dashboard`, `credit_card`, `more_horiz`, `shield_person`).
Settings: `FILL 0, GRAD 0, opsz 20, wght 400`. Sizes: **20px** nav icons, **16px** inline/trailing icons, 12px inside badges.
Idle icon colour: light `#6B6A86`, dark `#8A8D90`. Active: `#F7F7FF`.

---

## 2. Color primitives

### Brand (primary lavender-indigo)
| Step | Hex | | Step | Hex |
|---|---|---|---|---|
| brand-99 | `#F7F7FF` | | brand-35 | `#A1A1EC` |
| brand-98 | `#F3F3FF` | | brand-30 | `#9393E7` |
| brand-95 | `#ECECFF` | | **brand-25** | **`#7373C5`** ← core accent |
| brand-90 | `#E6E6FF` | | brand-20 | `#5C5CAB` |
| brand-80 | `#E1E1FF` | | brand-15 | `#46468F` ← CTA border / dark text on tint |
| brand-70 | `#D9D9FF` | | brand-10 | `#2D2D5F` ← headings (light) |
| brand-60 | `#D0D0FF` | | brand-5 | `#1B1B3C` ← deepest ink |
| brand-50 | `#C6C6FC` | | | |
| brand-40 | `#B4B4EC` ← `--surface-brand` (light) | | | |

### Brand secondary (muted violet)
`99 #F2F0FF` · `98 #E8E5FF` · `95 #DBD5FF` · `90 #C3BBF3` · `80 #ADA5E1` · `70 #9991CE` · `60 #857DBA` · `50 #7168A5` · `40 #5F5790` · `35 #534B82` · `30 #494276` · `20 #2E2950` · `15 #231F40` · `10 #1A1631` · `5 #121024`

### Neutral
`100 #FFFFFF` · `99 #FCFCFD` · `97 #F7F7F8` · `95 #F2F2F3` · `90 #E4E6E7` · `70 #AFB3B6` · `40 #61676B` · `25 #3D4143` · `20 #303336` · `15 #27292B` · `10 #181A1B` · `5 #0C0D0D` · `0 #000000`

### Status ramps
| Ramp | Steps |
|---|---|
| Red | `98 #FFF6F5` · `95 #FFEDEA` · `80 #FFB4AB` · `70 #FF877A` · `60 #FF6157` · `40 #BA1A1A` · `30 #DE3730` · `10 #330002` |
| Yellow | `98 #FFF9EB` · `90 #FFE5A3` · `80 #FFD362` · `70 #E6B538` · `40 #866000` · `30 #664900` · `15 #33280A` |
| Green | `98 #EBFFEE` · `95 #DBFFE2` · `80 #80D997` · mid `#65BD7E` · `50 #2D874E` · `40 #036D37` · `15 #00381B` |
| Blue | `98 #F0FAFF` · `95 #E8F7FF` · `80 #97DCFF` · `70 #53C6FF` · `50 #0082C3` · `40 #00689C` · `15 #002C42` |

### Clara-only extension ramps (not in DS v1.0)
| Ramp | Steps | Used for |
|---|---|---|
| **Pink** | `99 #FFFAFC` · `98 #FEF6FA` · `95 #FDE8F2` · `90 #FAD1E5` · `80 #F5A3CC` · `70 #F174B2` · `60 #EC4698` · **`50 #E7187F`** · `40 #B91365` · `30 #8B0E4C` · `20 #5C0A33` · `15 #450726` · `10 #2E0519` | accent / highlights |
| **Orange** | `99 #FFFCFA` · `98 #FFF9F5` · `95 #FFF1E6` · `90 #FFE3CC` · `80 #FEC79A` · `70 #FEAC67` · `60 #FD9035` · **`50 #FD7402`** · `40 #CA5D02` · `30 #984601` · `20 #652E01` · `15 #4C2301` · `10 #331700` | `--sup-1…7` heat scale (light: orange-20→80, dark reversed 90→30; track orange-90 / orange-15) |
| **Cyan** | `99 #FAFEFF` · `98 #F5FDFE` · `95 #E7FAFE` · `90 #CFF5FC` · `80 #9EEAFA` · `70 #6EE0F7` · `60 #3DD6F5` · **`50 #0DCAF0`** · `40 #0AA3C2` · `30 #087A91` · `20 #055161` · `15 #043D49` · `10 #032930` | `--product-chart-1…4` |

---

## 3. Semantic tokens (light → dark)

### Content (text & icons)
| Token | Light | Dark |
|---|---|---|
| `--content-primary` | `#181A1B` | `#F2F2F3` |
| `--content-secondary` | `#61676B` | `#AFB3B6` |
| `--content-disabled` | black 20% | white 30% |
| `--content-invert` | `#FFFFFF` | `#000000` |
| `--content-brand` | `#1B1B3C` | `#F7F7FF` |
| `--content-brand-alt` | `#2D2D5F` | `#E6E6FF` |
| `--content-on-brand` | `#121024` | `#1B1B3C` |
| `--content-error` | `#BA1A1A` | `#FF6157` |
| `--content-warning` | `#866000` | `#FFE5A3` |
| `--content-success` | `#036D37` | `#80D997` |
| `--content-info` | `#00689C` | `#53C6FF` |

### Surfaces
| Token | Light | Dark |
|---|---|---|
| `--surface-background` (page) | `#FCFCFD` | `#0C0D0D` |
| `--surface-primary` (card) | `#FFFFFF` | `#181A1B` |
| `--surface-secondary` | `#F7F7F8` | `#27292B` |
| `--surface-disabled` | `#F2F2F3` | `#3D4143` |
| `--surface-hover` / `--surface-press` | black 3% / 5% | white 10% / 15% |
| `--surface-overlay` (modal scrim) | black 65% | black 65% |
| `--surface-brand` | `#B4B4EC` | `#C6C6FC` |
| `--surface-brand-subdued` | `#E6E6FF` | `#A1A1EC` |
| `--surface-brand-hover` / `press` | brand-40 10% / 15% | brand-50 25% / 35% |
| `--surface-brand-secondary` | `#534B82` | `#7168A5` |
| `--surface-error` / `-subdued` | `#BA1A1A` / `#FFF6F5` | `#FF877A` / red-70 20% |
| `--surface-warning` / `-subdued` | `#FFD362` / `#FFF9EB` | `#FFE5A3` / yellow-80 15% |
| `--surface-success` / `-subdued` | `#2D874E` / `#EBFFEE` | `#80D997` / green-80 20% |
| `--surface-info` / `-subdued` | `#0082C3` / `#F0FAFF` | `#53C6FF` / blue-50 20% |
| `--page-gradient-mid` | `#F5F3FF` | `#1A1631` |

### Borders
| Token | Light | Dark |
|---|---|---|
| `--border-primary` | black 40% | white 50% |
| `--border-secondary` (inputs) | black 20% | white 30% |
| `--border-subdued` (default `--border`) | black 10% | white 15% |
| `--border-divider` | black 10% | white 15% |
| `--border-brand` (focus ring) | `#E1E1FF` | `#B4B4EC` |
| `--border-brand-alt` | `#C6C6FC` | `#D0D0FF` |
| `--border-error` / `warning` / `success` / `info` | `#FFB4AB` / `#FFD362` / `#80D997` / `#97DCFF` | `#BA1A1A` / `#866000` / `#2D874E` / `#00689C` |
| `--metallic-border` | black 8% | white 10% |

**Hard-coded chrome borders seen in components (light):** `#C6C7D8` (header, table head), `#ECE9F8` (card), `#E7E8F0` (row divider). Dark equivalents are white at 6–10%.

### Charts
| Token | Light | Dark |
|---|---|---|
| `--chart-1` | `#7373C5` (brand-25) | same |
| `--chart-2` | `#2D874E` (green-50) | same |
| `--chart-3` | `#0082C3` (blue-50) | same |
| `--chart-4` | `#866000` (yellow-40) | same |
| `--chart-5` | `#5C5CAB` (brand-20) | same |
| `--product-chart-1…4` | cyan-30 `#087A91`, cyan-40 `#0AA3C2`, cyan-20 `#055161`, cyan-50 `#0DCAF0` | cyan-60, cyan-40, cyan-80, cyan-30 |

---

## 4. Gradients

The visual signature of Clara is **soft vertical gradients on almost every surface** (top lighter → bottom darker), plus a lavender "glossy" gradient for anything active or primary.

### Brand gradients
| Name | CSS | Where |
|---|---|---|
| **Brand CTA** | `linear-gradient(180deg, #A1A1EC 0%, #7373C5 52%, #5C5CAB 100%)` | Primary buttons (`.clara-brand-cta`) |
| **Active nav** | `linear-gradient(180deg, #A1A1EC 0%, #7373C5 100%)` | Selected sidebar item, avatar (light) |
| Brand horizontal | `linear-gradient(90deg, #7373C5, #A1A1EC)` | progress / accent bars |
| Brand diagonal | `linear-gradient(160deg, #A1A1EC 0%, #7373C5 100%)` | badges, icon tiles |
| Brand deep | `linear-gradient(180deg, #2D2D5F 0%, #1B1B3C 100%)` | dark brand panels |
| Avatar (dark) | `linear-gradient(180deg, #645B96 0%, #423B68 100%)` | user avatar in dark mode |
| Brand (dark) | `linear-gradient(180deg, #7373C5 0%, #5C5C9E 100%)` | brand fills in dark mode |
| **Orb** | `radial-gradient(circle at 30% 30%, #8EB5FF, #5B5BD6 58%, #2B2F75)` | Clara voice orb / AI avatar |
| **Night hero** | `radial-gradient(circle at top, rgba(255,255,255,.22), transparent 35%), linear-gradient(160deg, #171739 0%, #2C3171 50%, #5B5BD6 100%)` | hero / feature panels |
| **Aurora** (animated) | `conic-gradient(from var(--angle), brand-40, brand-secondary-50, brand-50, brand-40)` — 14s spin | `.clara-aurora` |
| **Gradient-border card** (animated) | `conic-gradient(from var(--angle), transparent 0–270°, #6366F1 285°, #A5B4FC 300°, transparent 315°)` — 6s spin | `.gradient-border-card` (travelling light on a card edge) |

### Gloss overlays (stacked on top of brand fills)
- CTA top-half sheen: `linear-gradient(180deg, rgba(255,255,255,.40) 0%, transparent 100%)`, height 50%
- Active nav sheen: same at `.35`
- Soft highlights: white `.70`, `.25` → transparent

### Light-mode chrome gradients (all 180°, top → bottom)
| Surface | From → To |
|---|---|
| Sidebar | `#F8F9FC` → `#E8E9F1` |
| Top header bar | `#F8F9FC` → `#E9EAF2` |
| Table header row | `#F0F1F7` → `#E4E5EE` |
| Table body row | `#FCFCFE` → `#F7F8FB` (hover `#F7F7FD` → `#F2F3F8`) |
| Filters button | `#F7F7FF` → `#ECECFF` |
| Lavender panel | `#EFEDFB` → `#E6E2F7` (135°), `#F5F3FF` → `#E0DBF7` |
| Neutral chips / segmented | `#FCFCFE` → `#ECEFF5`, `#F6F7FB` → `#D8D9E6` |

### Status gradients
| Status | CSS |
|---|---|
| Success | `linear-gradient(180deg, #4CB778 0%, #2F9E63 100%)` |
| Danger | `linear-gradient(180deg, #E85D5D 0%, #C93636 100%)` · alt `#F08080 → #D64545` · `#E05A5D → #C93A3D` |
| Warning | `linear-gradient(180deg, #E8B955 0%, #D9A830 100%)` |
| Destructive menu item (light) | `#FEF2F2 → #FCE8E8` |

### Dark-mode chrome gradients
| Surface | CSS |
|---|---|
| Content area | `linear-gradient(160deg, #181A1B 0%, #0C0D0D 100%)` |
| Sidebar | flat `#131516` |
| Raised panels | `#232527 → #1B1D1E`, `#1E2022 → #1A1C1D`, `#2A2C2E → #222426 → #1E2022` |
| Brand-tinted panel | `#2A2A4A → #222240`, `rgba(115,115,197,.15) → rgba(115,115,197,.08)` |
| Violet panel | `#231E37 → #1C182E` |
| Danger panel | `#2E2222 → #261E1E` |
| Hover sheen | `rgba(255,255,255,.06) → rgba(255,255,255,.03)` |

---

## 5. Elevation & effects

### Shadows
| Use | Light | Dark |
|---|---|---|
| **Card / table container** | `0 1px 3px rgba(27,27,60,.06), 0 10px 30px -8px rgba(70,70,143,.16)` | `0 1px 3px rgba(0,0,0,.4), 0 10px 30px -8px rgba(0,0,0,.5)` |
| **Primary CTA** | `inset 0 1px 0 rgba(255,255,255,.6), inset 0 -2px 4px rgba(27,27,60,.5), 0 6px 16px -2px rgba(70,70,143,.55), 0 2px 4px rgba(27,27,60,.3)` | same |
| Active nav item | `inset 0 1px 0 rgba(255,255,255,.4), 0 1px 2px rgba(40,40,80,.2)` | same |
| Filters button | `inset 0 1px 0 rgba(255,255,255,.8), 0 2px 6px -1px rgba(70,70,143,.2)` | `inset 0 1px 0 rgba(255,255,255,.08), 0 2px 6px -1px rgba(0,0,0,.5)` |
| Header bar | `inset 0 1px 0 rgba(255,255,255,.9), 0 1px 2px rgba(40,40,80,.08)` | none |
| Avatar | `inset 0 1px 0 rgba(255,255,255,.3–.4), 0 2px 4px rgba(27,27,60,.3)` | same |
| Toast | `0 4px 12px rgba(0,0,0,.1)` | same |

Note the shadow tint: **light-mode shadows are indigo (`#1B1B3C` / `#46468F` at low alpha), not black.** That is what makes the UI feel lavender rather than grey.

### Metallic surface system (`.clara-metallic*`)
- **`.clara-metallic`**: card face. Background is `linear-gradient(180deg, white 6% → transparent 40% → black 3%)` over `--surface-primary`; 1px `--metallic-border`; `inset 0 1px 0 white 8%` plus `0 1px 3px black 12%`.
- **`.clara-metallic-raised`**: adds `0 2px 8px black 15%, 0 8px 24px black 8%` (dark: `0 2px 12px black 40%`).
- **`.clara-metallic-inset`**: recessed wells (inputs, trays). Inner gradient over `--surface-secondary`, `inset 0 1px 3px black 10%`.
- **`.clara-metallic-chrome-edge`**: 1px highlight line across the top edge (10%→90% width), white 20/35/20%.

### Other effects
- **`.clara-glow`**: on hover or focus, a brand-40 radial glow at 35% fades in behind the element (blur 12px, 220ms `cubic-bezier(.2,.7,.2,1)`).
- **`.clara-glass`**: `backdrop-filter: blur(18px) saturate(140%)`.
- **`.clara-shimmer`**: loading sweep, brand-40 at 25% moving across, 1.6s.
- Blur tokens: sm 8 · md 12 · lg 16 · xl 24 · 3xl 64 px.

---

## 6. Shape & spacing

| Token | Value | Where |
|---|---|---|
| `--radius` (base) | **8px** | buttons, inputs, icon buttons |
| radius-md | 6px | sidebar items |
| radius-2xl | 16px | |
| **Card radius** | **18px** | main content cards / tables |
| radius-3xl | 24px | |
| Pill | 9999px | badges, avatars, status chips |
| `--spacing` | 4px base unit | |

**Control heights:** CTA **40px** · compact button / input / icon button **32px** · sidebar item 32px · header bar **56px** · table row ~57px · badge 24px.

---

## 7. Components

### Primary button (`.clara-brand-cta`)
- Height 40, padding `0 16px`, radius 8, Roboto 14/500, text `#F7F7FF`
- Fill: Brand CTA gradient (`#A1A1EC → #7373C5 → #5C5CAB`), 1px border `#46468F`
- Gloss sheen on the top half (white 40% → 0); CTA shadow stack (see §5)
- Hover `brightness(1.1)`; press `scale(.97)`. Looks the same in both themes.

### Secondary / filter button (`.clara-filters-btn`)
- Light: fill `#F7F7FF → #ECECFF`, **2px border `#7373C5`**, text `#46468F`
- Dark: fill `#27292B → #1E2022`, border `#7373C5`, text `#C6C6FC`

### Outline / ghost button
- Height 32, padding `0 12px`, radius 8, 13/500
- Background `--surface-primary`, border `--border-subdued`, text `--content-secondary`; hover `--surface-hover`

### Icon button
- 32×32, radius 8, transparent; hover black 4% (light) or white 6% (dark)
- Focus ring: `3px rgba(115,115,197,.25)`

### Search input
- Height 32, width 200, padding `0 12px 0 32px` (leading icon), radius 8, 13px
- Background `--surface-primary`, border `--border-secondary`
- Focus: border `--surface-brand` plus 1px ring

### Sidebar
- Light: gradient `#F8F9FC → #E8E9F1`, top inset highlight white 90%. Dark: flat `#131516`.
- **Group label:** 11/600 uppercase, tracking 0.6px, colour `#9997B5`
- **Idle item:** 14/400, radius 6, padding 8. Icon `#6B6A86` / text `#3A3956` (light); icon `#8A8D90` / text `#B0B3B6` (dark); dark hover → `#F2F2F3`
- **Active item:** Active-nav gradient `#A1A1EC → #7373C5`, 1px `#46468F` border, text and icon `#F7F7FF`, 14/500, top-half gloss at 35%

### Top header bar
- Height 56, padding `0 16px`, bottom border `#C6C7D8` (light) / white 8% (dark)
- Light: gradient `#F8F9FC → #E9EAF2` with inset top highlight. Dark: transparent.
- Holds breadcrumb, "Powered by claritel.ai" link and avatar

### Card / table container
- Radius **18**, background `#FFFFFF` / `#181A1B`, border `#ECE9F8` / white 8%
- Card shadow (indigo-tinted in light mode)

### Data table
- **Header row:** gradient `#F0F1F7 → #E4E5EE` (light) / `#1E2022` (dark), bottom border `#C6C7D8` / white 10%
- **Header cell:** 11/600 uppercase, tracking 0.6, `#6B6A86` / `#9A9ABF`, padding `10px 20px` (first column 24px)
- **Body row:** gradient `#FCFCFE → #F7F8FB` (light) / transparent (dark), divider `#E7E8F0` / white 6%, hover `#F7F7FD → #F2F3F8`
- **Body cell:** 13/400, padding `12px 20px`; primary text 13/600 `#23223A`

### Badges / chips (pill, padding `4px 10px`, 12/500)
| Variant | Light | Dark |
|---|---|---|
| **Role / brand** | bg `#EEECFA`, text `#46468F`, with leading Material icon | bg `rgba(161,161,236,.15)`, text `#C6C6FC` |
| **Status: Active** | bg `#E8F6EE`, text `#1F7A4D`, 6px dot `#2F9E63` | bg `rgba(128,217,151,.15)`, 1px border `rgba(128,217,151,.3)`, text `#80D997` |
| Filter chip (e.g. "Last 7 days") | neutral pill, removable × | — |

### Avatar
- 32px circle, initials 12/600 `#F7F7FF`
- Light: `#A1A1EC → #7373C5`, border `#46468F`. Dark: `#645B96 → #423B68`, border `#221E3A`.

### Toasts (Sonner, dark theme)
| Type | bg | border | text |
|---|---|---|---|
| Default | `#000` | `hsl(0 0% 20%)` | — |
| Success | `hsl(150 100% 6%)` | `hsl(147 100% 12%)` | `hsl(150 86% 65%)` |
| Info | `hsl(215 100% 6%)` | `hsl(223 100% 12%)` | `hsl(216 87% 65%)` |
| Warning | `hsl(64 100% 6%)` | `hsl(60 100% 12%)` | `hsl(46 87% 65%)` |
| Error | `hsl(358 76% 10%)` | `hsl(357 89% 16%)` | `hsl(358 100% 81%)` |

---

## 8. Motion

| Token / class | Value |
|---|---|
| Default transition | 150ms `cubic-bezier(.4, 0, .2, 1)` |
| ease-out / ease-in-out | `cubic-bezier(0,0,.2,1)` / `cubic-bezier(.4,0,.2,1)` |
| Press feedback | `active:scale(.97)` on buttons |
| `.clara-animated-gradient` | background 200% size, 28s linear loop (`clara-gradient-flow`) |
| `.clara-aurora` | conic gradient, 14s spin |
| `.gradient-border-card` | conic edge light, 6s spin |
| `.clara-wave-1/2/3` | layered waveform drift, 16s / 22s (reverse) / 28s, offset 0 / 8 / 16% |
| `.clara-gradient-bar` | voice-bar pulse: `scaleY` to 65%, ease-in-out, alternate |
| `.clara-shimmer` | 1.6s sweep |
| Reduced motion | every Clara animation is disabled under `prefers-reduced-motion: reduce` |

---

## 9. Quick reference for marketing assets

- **Font:** Roboto (400/500/700). Use 700 for headlines, 500 for buttons, and 11px uppercase with 0.6px tracking for eyebrow labels.
- **Hero accent:** `#7373C5`. Pair with `#A1A1EC` (light end) and `#46468F` / `#2D2D5F` (dark end).
- **Signature button:** `#A1A1EC → #7373C5 → #5C5CAB` with a glossy top sheen and `#46468F` border.
- **Dark hero background:** `#171739 → #2C3171 → #5B5BD6` (160°) with a soft white radial at the top.
- **AI orb:** radial `#8EB5FF → #5B5BD6 → #2B2F75`.
- **Light canvases:** off-white `#FCFCFD`, lavender wash `#F5F3FF`, cards `#FFFFFF` with radius 18 and indigo-tinted shadows.
- **Dark canvases:** `#0C0D0D` page, `#181A1B` cards, `#131516` sidebar.
- **Accents beyond brand:** pink `#E7187F`, orange `#FD7402`, cyan `#0DCAF0` (charts / data-viz only in-app; use sparingly).

---

### Extraction notes
- Values come straight from production stylesheets and `getComputedStyle`. Hex values were converted from the `rgb()` values the browser reports.
- The pages sampled were the super-admin views (Dashboard, Users). Tenant-side screens such as the agent builder, call records and campaigns may use extra one-off component styles that are not captured here; the token layer is shared across all of them.
- No customer or user data is reproduced in this document.
