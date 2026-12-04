import Link from "next/link";
import { Icon } from "@/components/icon";
import { SplineScene } from "@/components/spline-scene";

/* The Spline scene is authored dark, so the hero is a permanent night
   section. `dark` on the wrapper re-points the design system's semantic
   tokens for this subtree, which is why the copy below can keep using
   text-content-brand and friends. */
export function Hero() {
  return (
    <section className="dark relative isolate -mt-16 flex min-h-svh flex-col justify-center overflow-hidden bg-[#07070f] pt-16">
      {/* Poster frame, captured from the scene itself. It holds the first
          paint, the reduced-motion case, and any load failure. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: "url('/spline/poster.jpg')" }}
      />

      <SplineScene className="absolute inset-0 -z-20 block size-full" />

      {/* Just enough to seat the copy. The scene is already near-black, so a
          heavy scrim buys no contrast and costs all the depth. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(7,7,15,0.62), rgba(7,7,15,0.28) 58%, rgba(7,7,15,0) 88%)",
        }}
      />

      {/* Settle into the page colour at the bottom edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{
          backgroundImage: "linear-gradient(to bottom, transparent, #07070f)",
        }}
      />

      <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center sm:py-24">
        <p className="clara-eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-content-brand-alt clara-glass">
          <span className="clara-orb size-2" />
          Clara Voice by Claritel.ai
        </p>

        <h1 className="mt-6 text-[clamp(1.875rem,5.2vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-balance text-content-brand">
          Action-based Voice AI agents for{" "}
          {/* The hyphen is a legal break point, and every width found it.
              Keep the compound together. */}
          <span className="whitespace-nowrap">high-stake</span> conversations
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-pretty text-content-secondary sm:text-lg sm:leading-8">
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
