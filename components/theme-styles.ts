import type { ResearchTheme } from "@/data/materials-data";

/** Tailwind classes per research theme; full class names so they are detected at build time. */
export const THEME_STYLES: Record<
  ResearchTheme,
  { dot: string; text: string; card: string; cardHover: string; button: string }
> = {
  sustainable: {
    dot: "bg-theme-sustainable",
    text: "text-theme-sustainable",
    card: "border-theme-sustainable/25 bg-linear-to-b from-theme-sustainable/10 to-transparent",
    cardHover: "hover:border-theme-sustainable/50",
    button: "text-theme-sustainable border-theme-sustainable/40 bg-theme-sustainable/10 hover:bg-theme-sustainable/20 hover:border-theme-sustainable/70",
  },
  aerospace: {
    dot: "bg-theme-aerospace",
    text: "text-theme-aerospace",
    card: "border-theme-aerospace/25 bg-linear-to-b from-theme-aerospace/10 to-transparent",
    cardHover: "hover:border-theme-aerospace/50",
    button: "text-theme-aerospace border-theme-aerospace/40 bg-theme-aerospace/10 hover:bg-theme-aerospace/20 hover:border-theme-aerospace/70",
  },
  energy: {
    dot: "bg-theme-energy",
    text: "text-theme-energy",
    card: "border-theme-energy/25 bg-linear-to-b from-theme-energy/10 to-transparent",
    cardHover: "hover:border-theme-energy/50",
    button: "text-theme-energy border-theme-energy/40 bg-theme-energy/10 hover:bg-theme-energy/20 hover:border-theme-energy/70",
  },
  multifunctional: {
    dot: "bg-theme-multifunctional",
    text: "text-theme-multifunctional",
    card: "border-theme-multifunctional/25 bg-linear-to-b from-theme-multifunctional/10 to-transparent",
    cardHover: "hover:border-theme-multifunctional/50",
    button: "text-theme-multifunctional border-theme-multifunctional/40 bg-theme-multifunctional/10 hover:bg-theme-multifunctional/20 hover:border-theme-multifunctional/70",
  },
};
