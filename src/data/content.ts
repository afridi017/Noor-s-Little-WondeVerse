/** Centralized, editable copy for the whole experience. */

export const experienceContent = {
  title: "NOOR'S LITTLE WONDERVERSE",
  tagline: "A little world, filled with little wonders.",
  heroTitle: "Hey Noor, welcome to your little universe.",
  heroDescription:
    "I made a tiny world of little wonders, just to add a little color to your day.",
  heroCta: "Step Inside",
  heroCaption: "An experience made with care.",
  introTitle: "A little space for a little wonder.",
  introText:
    "Colors, curious little details, and a few things waiting to be discovered.",
  introCaption: "Take your time. Explore what catches your eye.",
  introCta: "Visit the Color Laboratory",
  galleryTitle: "Little things. Lovely details.",
  galleryText: "Sometimes the smallest things bring the nicest little moments.",
  sunshineTitle: "A pocket full of sunshine.",
  sunshineText: "Open a little surprise. You never know which tiny bit of joy you'll find.",
  sunshineCta: "Give Me a Little Sunshine",
  playgroundTitle: "The art of small details.",
  playgroundText:
    "A tiny playground of light, color, and motion. Touch it, move through it, play a little.",
  noteTitle: "A little note for Noor.",
  finalTitle: "One last little wonder.",
  finalText: "There's just one more tiny surprise waiting.",
  finalCta: "Open One Last Surprise",
  finalMessage:
    "Bas ek chhoti si digital duniya thi — tumhare din mein thora sa rang aur ek muskurahat add karne ke liye.\n\nTake care, Noor. Keep shining.",
  finalSignature: "With warm wishes,\nIshaq",
  exploreAgain: "Explore Again",
  footerLine: "Designed with care by Ishaq.",
  footerTagline: "Built with imagination, creativity, and code.",
} as const;

export const personalNote = {
  greeting: "Dear Noor,",
  lines: [
    "Kabhi kabhi kisi ke din mein thori si khushi add karne ke liye koi bari wajah nahi chahiye hoti.",
    "Bas dil chahta hai ke uske chehre par ek muskurahat aa jaye.",
    "Tum apna khayal rakhna, apne sapnon ke liye waqt nikaalna aur apni khushi ko bhi ahmiyat dena.",
    "I hope life keeps bringing you beautiful little moments.",
  ],
  signature: "— Ishaq",
} as const;

export interface SceneDef {
  id: string;
  index: string;
  name: string;
}

export const scenes: SceneDef[] = [
  { id: "opening", index: "01", name: "Opening" },
  { id: "intro", index: "02", name: "Enter the Wonderverse" },
  { id: "color-lab", index: "03", name: "The Color Laboratory" },
  { id: "gallery", index: "04", name: "Little Things Gallery" },
  { id: "sunshine", index: "05", name: "Pocket Full of Sunshine" },
  { id: "playground", index: "06", name: "Art of Small Details" },
  { id: "note", index: "07", name: "A Little Note" },
  { id: "finale", index: "08", name: "One Last Surprise" },
];
