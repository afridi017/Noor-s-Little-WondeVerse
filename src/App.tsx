import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Opening } from "./sections/Opening";
import { Introduction } from "./sections/Introduction";
import { ColorLab } from "./sections/ColorLab";
import { LittleThingsGallery } from "./sections/LittleThingsGallery";
import { SunshineGenerator } from "./sections/SunshineGenerator";
import { ArtPlayground } from "./sections/ArtPlayground";
import { PersonalNote } from "./sections/PersonalNote";
import { FinalSurprise } from "./sections/FinalSurprise";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { motionConfig } from "./lib/motionConfig";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = useReducedMotion();
  const resetKey = useRef(0);

  // Coordinated scroll reveals via GSAP ScrollTrigger.
  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: motionConfig.reveal.distance },
          {
            opacity: 1,
            y: 0,
            duration: motionConfig.durations.normal,
            ease: motionConfig.eases.out,
            scrollTrigger: {
              trigger: el,
              start: motionConfig.reveal.start,
              once: true,
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [reducedMotion, resetKey.current]);

  const handleExploreAgain = () => {
    resetKey.current += 1;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className={`grain ${reducedMotion ? "reduced-motion" : ""}`}>
      <a className="skip-link" href="#intro">
        Skip to the experience
      </a>
      <Navigation />
      <main>
        <Opening />
        <Introduction />
        <ColorLab />
        <LittleThingsGallery />
        <SunshineGenerator />
        <ArtPlayground />
        <PersonalNote />
        <FinalSurprise onReset={handleExploreAgain} />
      </main>
      <Footer />
    </div>
  );
}
