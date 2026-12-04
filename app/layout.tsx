import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clara — Action-based Voice AI agents for high-stake conversations",
  description:
    "Clara's voice AI understands customer requests, fetches information, and takes action across connected business systems, so teams can manage complex workflows at scale.",
  icons: {
    icon: "/icons/icon_original.svg",
    apple: "/icons/icon_light_bg.svg",
  },
};

/* Runs before paint so a dark-mode visitor never sees a light flash. */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("clara-theme");
    var dark = stored ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,400,0,0&display=swap"
        />
      </head>
      <body className={`${roboto.variable} ${robotoMono.variable}`}>{children}</body>
    </html>
  );
}
