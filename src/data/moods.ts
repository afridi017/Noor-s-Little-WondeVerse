/** Centralized mood configuration for the Color Laboratory. */

export interface MoodConfig {
  id: string;
  name: string;
  description: string;
  /** primary accent used for object + highlights */
  accent: string;
  secondary: string;
  background: string;
  glow: string;
  particle: string;
  /** three.js light color */
  lightColor: string;
}

export const moods: MoodConfig[] = [
  {
    id: "golden-afternoon",
    name: "Golden Afternoon",
    description: "Warm, gentle, and sunlit. A slow afternoon in soft gold.",
    accent: "#FFB36D",
    secondary: "#FFD9A0",
    background:
      "radial-gradient(ellipse 90% 70% at 50% 30%, rgba(255,179,109,0.16), transparent 60%), radial-gradient(ellipse 70% 60% at 80% 80%, rgba(255,120,110,0.10), transparent 60%), linear-gradient(180deg, #1d1420 0%, #100F1B 100%)",
    glow: "rgba(255,179,109,0.35)",
    particle: "#FFD9A0",
    lightColor: "#FFC98A",
  },
  {
    id: "lavender-dream",
    name: "Lavender Dream",
    description: "Dreamlike and quiet. A soft violet haze, made for wandering.",
    accent: "#A58BFF",
    secondary: "#C9B8FF",
    background:
      "radial-gradient(ellipse 90% 70% at 50% 30%, rgba(165,139,255,0.18), transparent 60%), radial-gradient(ellipse 70% 60% at 20% 80%, rgba(120,90,200,0.12), transparent 60%), linear-gradient(180deg, #1a1230 0%, #100F1B 100%)",
    glow: "rgba(165,139,255,0.35)",
    particle: "#C9B8FF",
    lightColor: "#B79DFF",
  },
  {
    id: "coral-sunset",
    name: "Coral Sunset",
    description: "Energetic and expressive. Warm coral light, full of life.",
    accent: "#FF786E",
    secondary: "#FFB36D",
    background:
      "radial-gradient(ellipse 90% 70% at 50% 30%, rgba(255,120,110,0.18), transparent 60%), radial-gradient(ellipse 70% 60% at 80% 75%, rgba(255,179,109,0.12), transparent 60%), linear-gradient(180deg, #221019 0%, #100F1B 100%)",
    glow: "rgba(255,120,110,0.35)",
    particle: "#FFA79E",
    lightColor: "#FF9A8A",
  },
  {
    id: "mint-morning",
    name: "Mint Morning",
    description: "Fresh, light, and airy. A calm morning with a gentle breeze.",
    accent: "#79DCCB",
    secondary: "#B8F0E4",
    background:
      "radial-gradient(ellipse 90% 70% at 50% 30%, rgba(121,220,203,0.15), transparent 60%), radial-gradient(ellipse 70% 60% at 20% 75%, rgba(90,180,200,0.10), transparent 60%), linear-gradient(180deg, #0f1f22 0%, #100F1B 100%)",
    glow: "rgba(121,220,203,0.32)",
    particle: "#B8F0E4",
    lightColor: "#9FE8DA",
  },
];
