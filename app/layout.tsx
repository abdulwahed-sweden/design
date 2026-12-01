import type { Metadata } from "next"
import Link from "next/link"

import "katex/dist/katex.min.css"

import { ModeSwitch, modeScript } from "./_components/mode-switch"
import { fontVariables } from "./fonts"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: "Atlas", template: "%s · Atlas" },
  description: "Atlas, SweetLearns designsystem: bläck och papper.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 bg-primary px-3 py-2 font-ui text-primary-foreground focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
        >
          Hoppa till innehållet
        </a>
        <header className="sticky top-0 z-40 border-b border-foreground bg-background/95 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
            <Link href="/" className="font-display text-title-3 leading-none">
              Atlas
              <span className="hidden text-muted-foreground italic sm:inline">
                {" "}
                · bläck &amp; papper
              </span>
            </Link>
            <div className="flex items-center gap-5">
              <nav
                aria-label="Huvudmeny"
                className="hidden gap-5 font-ui text-caption font-medium sm:flex"
              >
                <Link href="/" className="hover:underline">
                  Lektion
                </Link>
                <Link href="/units/" className="hover:underline">
                  Enheter
                </Link>
                <Link href="/subjects/" className="hover:underline">
                  Ämnen
                </Link>
                <Link href="/system/" className="hover:underline">
                  System
                </Link>
              </nav>
              <ModeSwitch />
            </div>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="material-ink">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-10 font-ui text-caption text-muted-foreground sm:px-8">
            <span>Atlas · SweetLearns designsystem · MIT</span>
            <nav aria-label="Sidfot" className="flex gap-5 sm:hidden">
              <Link href="/">Lektion</Link>
              <Link href="/units/">Enheter</Link>
              <Link href="/subjects/">Ämnen</Link>
              <Link href="/system/">System</Link>
            </nav>
            <span>Ikoner: Phosphor (MIT) · Typsnitt: SIL OFL</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
