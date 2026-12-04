import Link from "next/link";
import { Icon } from "@/components/icon";
import { ReactiveGrid } from "@/components/reactive-grid";

export function Hero() {
  return (
    /* -mt-16 pt-16 pulls the section up behind the sticky header so the
       lavender wash and the tile field run under the glass, with no seam
       at the top of the page. */
    <section className="relative isolate -mt-16 flex min-h-svh flex-col justify-center overflow-hidden pt-16">
      {/* Lavender wash behind everything. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-(image:--gradient-lavender-wide)"
      />

      {/* The reactive field. Masked so it reads strongest at the edges and
          clears out behind the headline, which keeps the copy legible
          without dropping a scrim over the whole animation. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          maskImage:
            "radial-gradient(ellipse 62% 58% at 50% 46%, transparent 8%, rgba(0,0,0,0.5) 52%, #000 84%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 62% 58% at 50% 46%, transparent 8%, rgba(0,0,0,0.5) 52%, #000 84%)",
        }}
      >
        <ReactiveGrid className="block size-full" />
      </div>

      {/* Settle the field into the page colour at the bottom edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent, var(--surface-background))",
        }}
      />

      <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center sm:py-24">
        <p className="clara-eyebrow inline-flex items-center gap-2 rounded-full border border-border-brand-alt bg-surface-primary/70 px-3 py-1.5 text-content-brand-alt clara-glass">
          <span className="clara-orb size-2" />
          Clara Voice by Claritel.ai
        </p>

        <h1 className="mt-6 text-[clamp(1.875rem,5.2vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-content-brand text-balance">
          Action-based Voice AI agents for{" "}
          {/* The hyphen is a legal break point, and every width found it.
              Keep the compound together. */}
          <span className="whitespace-nowrap">high-stake</span> conversations
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-content-secondary text-pretty sm:text-lg sm:leading-8">
          Our voice AI for customer queries helps teams manage customer conversations at scale.
          The business voice agent understands requests, fetches information, and takes action
          across connected business systems. So, teams can focus more on productive tasks and
          manage complex workflows.
        </p>

        <div className="mt-9 flex justify-center sm:mt-10">
          <Link
            href="#talk-to-clara"
            id="talk-to-clara"
            className="clara-brand-cta clara-cta-hero clara-glow"
          >
            <Icon name="graphic_eq" size={20} />
            Talk to Clara
          </Link>
        </div>
      </div>
    </section>
  );
}
