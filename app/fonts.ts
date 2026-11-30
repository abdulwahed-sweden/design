import {
  Atkinson_Hyperlegible_Next,
  Geist,
  IBM_Plex_Sans_Arabic,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google"

// Keep in sync with FONTS in scripts/build-tokens.ts: same families, weights
// and variable names (the variables are read by the stacks in foundation.css).

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
})

const atkinsonHyperlegibleNext = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-atkinson-hyperlegible-next",
})

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
})

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-arabic",
})

export const fontVariables = [
  instrumentSerif.variable,
  atkinsonHyperlegibleNext.variable,
  geist.variable,
  jetbrainsMono.variable,
  ibmPlexSansArabic.variable,
].join(" ")
