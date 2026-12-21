import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { ThreeCanvas } from "../components/three/ThreeCanvas";
import { experienceContent } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { motionConfig } from "../lib/motionConfig";

export function Opening() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  // Cinematic entrance choreography.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: motionConfig.eases.out } });
      tl.fromTo(".hero-glow", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.4 })
        .fromTo(
          ".hero-stage",
          { opacity: 0, y: 40, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2 },
          "-=0.9",
        )
        .fromTo(
          ".hero-title",
          { opacity: 0, y: 34 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.6",
        )
        .fromTo(
          ".hero-desc",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.45",
        )
        .fromTo(
          ".hero-cta-row",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.35",
        )
        .fromTo(".scroll-hint", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.2");
    }, root);
    return () => ctx.revert();
  }, [reducedMotion]);

  const stepInside = () => {
    const root = rootRef.current;
    const intro = document.getElementById("intro");
    if (!root || !intro) return;
    if (reducedMotion) {
      intro.scrollIntoView({ behavior: "auto" });
      return;
    }
    // Light expansion + sculpture illumination, then glide to the next scene.
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => intro.scrollIntoView({ behavior: "smooth" }),
      });
      tl.to(".hero-glow", { opacity: 1.6, scale: 1.5, duration: 0.7, ease: "power2.out" })
        .to(".hero-stage", { scale: 1.06, duration: 0.7, ease: "power2.out" }, 0)
        .to(".hero-copy", { opacity: 0.35, y: -14, duration: 0.6 }, 0);
    }, root);
    window.setTimeout(() => ctx.revert(), 1600);
  };

  return (
    <section className="hero" id="opening" ref={rootRef} aria-label="Opening">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" style={{ marginBottom: "1.4rem" }}>
            {experienceContent.title}
          </p>
          <h1 className="hero-title">
            Hey Noor, welcome to your <span className="accent-word">little universe.</span>
          </h1>
          <p className="hero-desc">{experienceContent.heroDescription}</p>
          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={stepInside}>
              <span>{experienceContent.heroCta}</span>
              <ArrowDown size={17} aria-hidden="true" />
            </button>
            <span className="hero-caption">{experienceContent.heroCaption}</span>
          </div>
        </div>
        <div className="hero-stage">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-canvas-wrap">
            <ThreeCanvas
              variant="hero"
              label="An abstract glass sculpture of intertwined translucent ribbons, slowly rotating"
            />
          </div>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="scroll-hint-line" />
      </div>
    </section>
  );
}
