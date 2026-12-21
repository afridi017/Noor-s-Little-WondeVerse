import { useState } from "react";
import { Check } from "lucide-react";
import { ThreeCanvas } from "../components/three/ThreeCanvas";
import { SceneLabel } from "../components/common";
import { moods } from "../data/moods";

export function ColorLab() {
  const [moodIndex, setMoodIndex] = useState(1); // Lavender Dream default
  const mood = moods[moodIndex];

  return (
    <section
      className="section color-lab"
      id="color-lab"
      aria-labelledby="lab-title"
      style={{ background: mood.background }}
    >
      <div className="container">
        <SceneLabel index="03" name="The Color Laboratory" />
        <h2 className="section-title" id="lab-title" data-reveal style={{ marginTop: "1.2rem" }}>
          Choose a mood. Watch the world change.
        </h2>

        <div className="lab-grid">
          <div className="lab-stage" data-reveal>
            <div
              className="lab-glow"
              aria-hidden="true"
              style={{ background: `radial-gradient(circle, ${mood.glow}, transparent 70%)` }}
            />
            <ThreeCanvas
              variant="lab"
              label={`Abstract morphing glass object in ${mood.name} colors`}
              accentColor={mood.accent}
              secondaryColor={mood.secondary}
              lightColor={mood.lightColor}
            />
          </div>

          <div data-reveal>
            <p className="eyebrow">Now playing</p>
            <p className="lab-mood-name" aria-live="polite">
              {mood.name}
            </p>
            <p className="lab-mood-desc">{mood.description}</p>

            <div className="mood-controls" role="group" aria-label="Choose a mood">
              {moods.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  className="mood-btn"
                  aria-pressed={i === moodIndex}
                  onClick={() => setMoodIndex(i)}
                  style={
                    {
                      "--mood-accent": m.accent,
                      "--swatch-a": m.accent,
                      "--swatch-b": m.secondary,
                    } as React.CSSProperties
                  }
                >
                  <span className="mood-swatch" aria-hidden="true" />
                  <span className="mood-btn-label">{m.name}</span>
                  <Check className="mood-btn-check" size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
