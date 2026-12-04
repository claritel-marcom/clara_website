import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

/* Nav targets are placeholders until those pages exist. */
const NAV = [
  { label: "Product", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Company", href: "#" },
];

/* The header sits over the hero's Spline scene, which is authored dark, so
   it carries the design system's `dark` token set in every theme and uses
   the on-dark wordmark. */
export function SiteHeader() {
  return (
    <header className="dark sticky top-0 z-50 border-b border-white/10 bg-[#07070f]/55 clara-glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Clara home" className="shrink-0">
          <Image
            src="/logos/on_dark.svg"
            alt="Clara by Claritel.ai"
            width={122}
            height={36}
            priority
            unoptimized
          />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-content-secondary transition-colors hover:bg-white/10 hover:text-content-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="#talk-to-clara" className="clara-brand-cta hidden sm:inline-flex">
            Talk to Clara
          </Link>
        </div>
      </div>
    </header>
  );
}
