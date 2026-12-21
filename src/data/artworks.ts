/** Data for the six original artworks in the Little Things Gallery. */

export type ArtworkVisual = "bloom" | "perspective" | "joy" | "brilliant" | "curious" | "ordinary";

export interface Artwork {
  id: string;
  number: string;
  title: string;
  visual: ArtworkVisual;
  message: string;
  /** layout span hint for the asymmetric grid */
  span: "tall" | "wide" | "standard" | "small";
  accent: string;
  secondary: string;
}

export const artworks: Artwork[] = [
  {
    id: "floating-bloom",
    number: "01",
    title: "The Floating Bloom",
    visual: "bloom",
    message: "May your days always have a little room for beauty.",
    span: "tall",
    accent: "#FF786E",
    secondary: "#FFB36D",
  },
  {
    id: "different-perspective",
    number: "02",
    title: "A Different Perspective",
    visual: "perspective",
    message: "Beautiful things can appear when we look at the ordinary in a new way.",
    span: "wide",
    accent: "#A58BFF",
    secondary: "#79DCCB",
  },
  {
    id: "color-of-joy",
    number: "03",
    title: "The Color of Joy",
    visual: "joy",
    message: "May little moments bring unexpected colors into your day.",
    span: "standard",
    accent: "#FFB36D",
    secondary: "#FF786E",
  },
  {
    id: "quietly-brilliant",
    number: "04",
    title: "Quietly Brilliant",
    visual: "brilliant",
    message: "You do not need to be loud to be remarkable.",
    span: "small",
    accent: "#FFF7EE",
    secondary: "#A58BFF",
  },
  {
    id: "curious-little-thing",
    number: "05",
    title: "A Curious Little Thing",
    visual: "curious",
    message: "Stay curious. The world is full of little things worth discovering.",
    span: "standard",
    accent: "#79DCCB",
    secondary: "#A58BFF",
  },
  {
    id: "beautiful-ordinary",
    number: "06",
    title: "The Beautiful Ordinary",
    visual: "ordinary",
    message: "Ordinary days can hold extraordinary little moments.",
    span: "wide",
    accent: "#FFB36D",
    secondary: "#FFF7EE",
  },
];
