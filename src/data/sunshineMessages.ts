/** Curated sunshine messages. Fully offline, no API required. */

export const sunshineMessages: string[] = [
  "Aaj apne liye bhi thora waqt nikaalna.",
  "Take a little pause. You deserve one.",
  "Your small efforts matter too.",
  "A cup of something you love can make an ordinary moment feel special.",
  "Don't forget to notice the beautiful things around you.",
  "A little rest is also progress.",
  "May something unexpectedly lovely happen today.",
  "You are allowed to have a slow day.",
  "Keep a little room for curiosity.",
  "Your happiness deserves attention.",
  "A small smile can brighten an ordinary afternoon.",
  "One little step at a time is perfectly fine.",
  "Find a moment to do something just because you enjoy it.",
  "Let yourself enjoy the little things.",
  "There is no need to make every moment productive.",
];

export const sunshineFallback = "A little sunshine is on its way to you.";

export function pickSunshineMessage(previousIndex: number): { index: number; text: string } {
  if (sunshineMessages.length === 0) return { index: -1, text: sunshineFallback };
  if (sunshineMessages.length === 1) return { index: 0, text: sunshineMessages[0] };
  let next = previousIndex;
  // Avoid immediate repetition when possible.
  while (next === previousIndex) {
    next = Math.floor(Math.random() * sunshineMessages.length);
  }
  return { index: next, text: sunshineMessages[next] };
}
