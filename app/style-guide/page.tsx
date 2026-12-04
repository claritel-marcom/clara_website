import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Icon } from "@/components/icon";

/* Swatches reference the tokens through var() rather than generated class
   names, so nothing here depends on Tailwind seeing a dynamic string. */

type Ramp = { label: string; prefix: string; steps: number[]; note?: string };

const BRAND_RAMPS: Ramp[] = [
  {
    label: "Brand",
    prefix: "brand",
    steps: [99, 98, 95, 90, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5],
    note: "25 is the core accent. 15 is the CTA border, 10 the heading ink.",
  },
  {
    label: "Brand secondary",
    prefix: "brand-secondary",
    steps: [99, 98, 95, 90, 80, 70, 60, 50, 40, 35, 30, 20, 15, 10, 5],
  },
  {
    label: "Neutral",
    prefix: "neutral",
    steps: [100, 99, 97, 95, 90, 70, 40, 25, 20, 15, 10, 5, 0],
    note: "100 is white and 0 is black — inverted against stock Tailwind.",
  },
];

const STATUS_RAMPS: Ramp[] = [
  { label: "Red", prefix: "red", steps: [98, 95, 80, 70, 60, 40, 30, 10] },
  { label: "Yellow", prefix: "yellow", steps: [98, 90, 80, 70, 40, 30, 15] },
  { label: "Green", prefix: "green", steps: [98, 95, 80, 65, 50, 40, 15] },
  { label: "Blue", prefix: "blue", steps: [98, 95, 80, 70, 50, 40, 15] },
];

const CLARA_RAMPS: Ramp[] = [
  {
    label: "Pink",
    prefix: "pink",
    steps: [99, 98, 95, 90, 80, 70, 60, 50, 40, 30, 20, 15, 10],
    note: "Accents and highlights.",
  },
  {
    label: "Orange",
    prefix: "orange",
    steps: [99, 98, 95, 90, 80, 70, 60, 50, 40, 30, 20, 15, 10],
    note: "Heat scales.",
  },
  {
    label: "Cyan",
    prefix: "cyan",
    steps: [99, 98, 95, 90, 80, 70, 60, 50, 40, 30, 20, 15, 10],
    note: "Product charts.",
  },
];

const CONTENT_TOKENS = [
  "content-primary",
  "content-secondary",
  "content-disabled",
  "content-invert",
  "content-brand",
  "content-brand-alt",
  "content-on-brand",
  "content-error",
  "content-warning",
  "content-success",
  "content-info",
];

const SURFACE_TOKENS = [
  "surface-background",
  "surface-primary",
  "surface-secondary",
  "surface-disabled",
  "surface-brand",
  "surface-brand-subdued",
  "surface-brand-secondary",
  "surface-error",
  "surface-error-subdued",
  "surface-warning",
  "surface-warning-subdued",
  "surface-success",
  "surface-success-subdued",
  "surface-info",
  "surface-info-subdued",
];

const BORDER_TOKENS = [
  "border-primary",
  "border-secondary",
  "border-subdued",
  "border-divider",
  "border-brand",
  "border-brand-alt",
  "border-error",
  "border-warning",
  "border-success",
  "border-info",
];

const GRADIENTS = [
  ["gradient-brand-cta", "Primary buttons"],
  ["gradient-brand-nav", "Active nav, avatar"],
  ["gradient-brand-h", "Progress and accent bars"],
  ["gradient-brand-diag", "Badges, icon tiles"],
  ["gradient-brand-deep", "Dark brand panels"],
  ["gradient-night-hero", "Hero and feature panels"],
  ["gradient-orb", "Voice orb / AI avatar"],
  ["gradient-success", "Success fills"],
  ["gradient-danger", "Destructive fills"],
  ["gradient-warning", "Warning fills"],
  ["gradient-lavender", "Lavender panel"],
  ["gradient-filters", "Secondary button"],
];

const SHADOWS = [
  ["shadow-card-value", "Card / table container"],
  ["shadow-cta", "Primary CTA"],
  ["shadow-nav-active", "Active nav item"],
  ["shadow-filters-value", "Filters button"],
  ["shadow-avatar", "Avatar"],
  ["shadow-toast", "Toast"],
];

function Section({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border-divider pt-10">
      <h2 className="text-xl font-bold tracking-[0.1px] text-content-brand-alt">{title}</h2>
      {lead ? <p className="mt-1 max-w-2xl text-compact text-content-secondary">{lead}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function RampRow({ ramp }: { ramp: Ramp }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className="text-sm font-medium text-content-primary">{ramp.label}</h3>
        {ramp.note ? <p className="text-xs text-content-secondary">{ramp.note}</p> : null}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {ramp.steps.map((step) => (
          <div key={step} className="w-[68px]">
            <div
              className="h-12 rounded-lg border border-border-subdued"
              style={{ backgroundColor: `var(--color-${ramp.prefix}-${step})` }}
            />
            <div className="mt-1 font-mono text-[10px] text-content-secondary">{step}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TokenSwatch({ token, kind }: { token: string; kind: "fill" | "text" | "line" }) {
  return (
    <div className="flex items-center gap-3">
      {kind === "fill" ? (
        <div
          className="size-9 shrink-0 rounded-lg border border-border-subdued"
          style={{ backgroundColor: `var(--${token})` }}
        />
      ) : null}
      {kind === "text" ? (
        <div
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-subdued bg-surface-secondary text-sm font-bold"
          style={{ color: `var(--${token})` }}
        >
          Aa
        </div>
      ) : null}
      {kind === "line" ? (
        <div
          className="size-9 shrink-0 rounded-lg bg-surface-secondary"
          style={{ border: `2px solid var(--${token})` }}
        />
      ) : null}
      <code className="font-mono text-[11px] text-content-secondary">--{token}</code>
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="min-h-dvh clara-surface">
      <header className="clara-header sticky top-0 z-10 flex items-center justify-between clara-glass">
        <div className="flex items-center gap-3">
          <Image
            src="/logos/on_light.svg"
            alt="Clara"
            width={102}
            height={30}
            className="dark:hidden"
            priority
          />
          <Image
            src="/logos/on_dark.svg"
            alt="Clara"
            width={102}
            height={30}
            className="hidden dark:block"
            priority
          />
          <span className="clara-eyebrow text-content-secondary">Style guide</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <div>
          <p className="clara-eyebrow text-content-secondary">Claritel Design System v1.0</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-content-brand-alt">
            Clara theme tokens
          </h1>
          <p className="mt-3 max-w-2xl text-content-secondary">
            Every value on this page comes from the theme file. Flip the toggle to confirm the
            semantic layer follows the active theme. Primitives stay fixed; only the semantic
            tokens move.
          </p>
        </div>

        <Section
          title="Typography"
          lead="Roboto at 400, 500 and 700, with Roboto Mono for identifiers. The interface runs small: 11, 12, 13, 14 and 20 pixels do nearly all the work."
        >
          <div className="space-y-4">
            <p className="clara-eyebrow text-content-secondary">Eyebrow · 11 / 600 / uppercase</p>
            <p className="clara-page-title">Page title · 20 / 700</p>
            <p className="text-base">Body · 16 / 400 · the default for running text</p>
            <p className="text-sm font-medium">Button label · 14 / 500</p>
            <p className="text-compact">Compact control and table cell · 13 / 400</p>
            <p className="text-xs font-medium">Badge · 12 / 500</p>
            <p className="font-mono text-compact text-content-secondary">
              Roboto Mono · ag_01HQ4F7K2N · identifiers and code
            </p>
          </div>
        </Section>

        <Section title="Brand and neutral primitives">
          <div className="space-y-6">
            {BRAND_RAMPS.map((ramp) => (
              <RampRow key={ramp.prefix} ramp={ramp} />
            ))}
          </div>
        </Section>

        <Section title="Status ramps">
          <div className="space-y-6">
            {STATUS_RAMPS.map((ramp) => (
              <RampRow key={ramp.prefix} ramp={ramp} />
            ))}
          </div>
        </Section>

        <Section
          title="Clara extension ramps"
          lead="Not part of Design System v1.0. In the app these are reserved for charts and data visualisation. Use them sparingly in marketing."
        >
          <div className="space-y-6">
            {CLARA_RAMPS.map((ramp) => (
              <RampRow key={ramp.prefix} ramp={ramp} />
            ))}
          </div>
        </Section>

        <Section
          title="Semantic tokens"
          lead="This is the layer to build against. Reach for a primitive only when no semantic token fits."
        >
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="clara-eyebrow mb-3 text-content-secondary">Content</h3>
              <div className="space-y-2">
                {CONTENT_TOKENS.map((t) => (
                  <TokenSwatch key={t} token={t} kind="text" />
                ))}
              </div>
            </div>
            <div>
              <h3 className="clara-eyebrow mb-3 text-content-secondary">Surface</h3>
              <div className="space-y-2">
                {SURFACE_TOKENS.map((t) => (
                  <TokenSwatch key={t} token={t} kind="fill" />
                ))}
              </div>
            </div>
            <div>
              <h3 className="clara-eyebrow mb-3 text-content-secondary">Border</h3>
              <div className="space-y-2">
                {BORDER_TOKENS.map((t) => (
                  <TokenSwatch key={t} token={t} kind="line" />
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section
          title="Gradients"
          lead="Soft vertical gradients on nearly every surface, plus a glossy lavender for anything primary or active. This is the signature of the brand."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GRADIENTS.map(([token, use]) => (
              <div key={token}>
                <div
                  className="h-20 rounded-lg border border-border-subdued"
                  style={{ backgroundImage: `var(--${token})` }}
                />
                <p className="mt-1.5 text-xs font-medium text-content-primary">{use}</p>
                <code className="font-mono text-[10px] text-content-secondary">--{token}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Elevation"
          lead="Light-mode shadows are tinted indigo rather than black. That tint is what keeps the interface reading lavender instead of grey."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SHADOWS.map(([token, use]) => (
              <div
                key={token}
                className="rounded-card bg-surface-primary p-4"
                style={{ boxShadow: `var(--${token})` }}
              >
                <p className="text-xs font-medium text-content-primary">{use}</p>
                <code className="font-mono text-[10px] text-content-secondary">--{token}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Metallic surfaces"
          lead="A face, a raised variant and a recessed well, each with a hairline chrome edge."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="clara-metallic clara-metallic-chrome-edge rounded-card p-5">
              <p className="text-compact font-medium">clara-metallic</p>
              <p className="mt-1 text-xs text-content-secondary">Card face</p>
            </div>
            <div className="clara-metallic-raised clara-metallic-chrome-edge rounded-card p-5">
              <p className="text-compact font-medium">clara-metallic-raised</p>
              <p className="mt-1 text-xs text-content-secondary">Lifted panel</p>
            </div>
            <div className="clara-metallic-inset rounded-card p-5">
              <p className="text-compact font-medium">clara-metallic-inset</p>
              <p className="mt-1 text-xs text-content-secondary">Recessed well</p>
            </div>
          </div>
        </Section>

        <Section title="Shape and control heights">
          <div className="flex flex-wrap items-end gap-6">
            {[
              ["rounded-md", "6", "Sidebar items"],
              ["rounded-lg", "8", "Buttons, inputs"],
              ["rounded-2xl", "16", "Large panels"],
              ["rounded-card", "18", "Cards and tables"],
              ["rounded-3xl", "24", "Feature blocks"],
              ["rounded-full", "pill", "Badges, avatars"],
            ].map(([cls, px, use]) => (
              <div key={cls}>
                <div className={`size-16 bg-surface-brand-subdued ${cls}`} />
                <p className="mt-1.5 font-mono text-[10px] text-content-secondary">{cls}</p>
                <p className="text-[10px] text-content-secondary">
                  {px} · {use}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Components">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <button className="clara-brand-cta">
                <Icon name="graphic_eq" size={16} />
                Talk to Clara
              </button>
              <button className="clara-filters-btn">
                <Icon name="filter_list" size={16} />
                Filters
              </button>
              <button className="clara-btn-outline">Secondary</button>
              <button className="clara-icon-btn">
                <Icon name="more_horiz" size={20} />
              </button>
              <input className="clara-input w-[200px]" placeholder="Search" />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="clara-badge clara-badge-brand">
                <Icon name="shield_person" size={12} />
                Super admin
              </span>
              <span className="clara-badge clara-badge-success">
                <span className="size-1.5 rounded-full bg-[#2f9e63]" />
                Active
              </span>
              <span className="clara-avatar">AK</span>
              <span className="clara-orb size-9 shadow-avatar" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <nav className="clara-sidebar rounded-card border border-border-card p-3">
                <p className="clara-eyebrow mb-2 px-2 text-[#9997b5]">Platform</p>
                <div className="space-y-1">
                  <a className="clara-nav-item-active">
                    <Icon name="dashboard" size={20} />
                    Dashboard
                  </a>
                  <a className="clara-nav-item">
                    <Icon name="group" size={20} />
                    Users
                  </a>
                  <a className="clara-nav-item">
                    <Icon name="credit_card" size={20} />
                    Billing
                  </a>
                </div>
              </nav>

              <div className="clara-card overflow-hidden">
                <table className="w-full text-left">
                  <thead className="clara-table-head">
                    <tr>
                      <th className="clara-eyebrow px-6 py-2.5 text-content-secondary">Agent</th>
                      <th className="clara-eyebrow px-5 py-2.5 text-content-secondary">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Front desk", "Active"],
                      ["Outbound sales", "Active"],
                    ].map(([name, status]) => (
                      <tr key={name} className="clara-table-row">
                        <td className="px-6 py-3 text-compact font-semibold">{name}</td>
                        <td className="px-5 py-3">
                          <span className="clara-badge clara-badge-success">
                            <span className="size-1.5 rounded-full bg-[#2f9e63]" />
                            {status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="clara-night-hero rounded-card p-8">
              <p className="clara-eyebrow text-brand-50">Night hero</p>
              <p className="mt-2 max-w-md text-2xl font-bold">
                The dark panel used for heroes and feature blocks.
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Motion"
          lead="Default transition is 150ms on the standard easing curve. Every animation below stops under prefers-reduced-motion."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="clara-gradient-border p-5">
              <p className="text-compact font-medium">clara-gradient-border</p>
              <p className="mt-1 text-xs text-content-secondary">Travelling edge light, 6s</p>
            </div>
            <div className="overflow-hidden rounded-card border border-border-subdued">
              <div className="clara-aurora h-full min-h-[84px] w-full" />
            </div>
            <div className="clara-card flex items-center p-5">
              <div className="clara-shimmer h-3 w-full rounded-full bg-surface-secondary" />
            </div>
          </div>
        </Section>

        <footer className="border-t border-border-divider pt-6 pb-4">
          <p className="text-xs text-content-secondary">
            Tokens defined in <code className="font-mono">app/theme.css</code>. Utilities in{" "}
            <code className="font-mono">app/globals.css</code>. Written reference in{" "}
            <code className="font-mono">docs/ui-style-guide.md</code>.
          </p>
        </footer>
      </main>
    </div>
  );
}
