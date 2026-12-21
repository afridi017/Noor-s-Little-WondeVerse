import { useState } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { ThreeCanvas } from "../components/three/ThreeCanvas";
import { SceneLabel } from "../components/common";
import { experienceContent } from "../data/content";

export function FinalSurprise({ onReset }: { onReset: () => void }) {
  const [revealed, setRevealed] = useState(false);

  const handleReset = () => {
    setRevealed(false);
    onReset();
  };

  return (
    <section
      className={`section finale ${revealed ? "is-revealed" : ""}`}
      id="finale"
      aria-labelledby="finale-title"
    >
      <div className="container">
        <SceneLabel index="08" name="One Last Little Surprise" />
        <h2 className="section-title" id="finale-title" data-reveal style={{ margin: "1.2rem auto 0" }}>
          {experienceContent.finalTitle}
        </h2>
        <p className="section-lede" data-reveal style={{ margin: "1rem auto 0" }}>
          {experienceContent.finalText}
        </p>

        <div className="finale-stage" data-reveal>
          <div className="finale-glow" aria-hidden="true" />
          <ThreeCanvas
            variant="final"
            label="A glowing glass orb with two orbiting rings"
            accentColor="#FFB36D"
            secondaryColor="#A58BFF"
            lightColor="#FFD9A0"
            revealed={revealed}
          />
        </div>

        {!revealed ? (
          <div data-reveal>
            <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)}>
              <Sparkles size={17} aria-hidden="true" />
              <span>{experienceContent.finalCta}</span>
            </button>
          </div>
        ) : (
          <>
            <p className="finale-name" aria-live="polite">
              Noor
            </p>
            <p className="finale-message">{experienceContent.finalMessage}</p>
            <p className="finale-signature">{experienceContent.finalSignature}</p>
            <div className="finale-actions">
              <button type="button" className="btn btn-ghost" onClick={handleReset}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>{experienceContent.exploreAgain}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
