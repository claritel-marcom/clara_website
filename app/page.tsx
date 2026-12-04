import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Icon } from "@/components/icon";

/* Placeholder landing page. It exists so the theme has somewhere to prove
   itself; replace it with the real marketing site. */
export default function Home() {
  return (
    <div className="min-h-dvh clara-surface">
      <header className="clara-header flex items-center justify-between">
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
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <span className="clara-orb mx-auto block size-20 shadow-avatar" />
        <p className="clara-eyebrow mt-8 text-content-secondary">Clara Voice by Claritel.ai</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-content-brand-alt">
          Voice agents that sound like your best person.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-content-secondary">
          This is a placeholder home page. The theme is wired and ready, so the real marketing
          site can be built on top of it.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link href="/style-guide" className="clara-brand-cta">
            <Icon name="palette" size={16} />
            View the style guide
          </Link>
        </div>
      </main>
    </div>
  );
}
