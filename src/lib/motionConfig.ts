/** Shared motion defaults used across the experience. */

export const motionConfig = {
  durations: {
    fast: 0.35,
    normal: 0.7,
    slow: 1.1,
    cinematic: 1.5,
  },
  eases: {
    out: "power3.out",
    inOut: "sine.inOut",
    expo: "expo.out",
    soft: "power2.out",
  },
  reveal: {
    distance: 36,
    scale: 0.97,
    stagger: 0.09,
    start: "top 85%",
  },
} as const;
