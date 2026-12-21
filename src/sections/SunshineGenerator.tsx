import { useRef, useState } from "react";
import { Sun } from "lucide-react";
import { SceneLabel } from "../components/common";
import { experienceContent } from "../data/content";
import { pickSunshineMessage } from "../data/sunshineMessages";

const SPARKS = [
  { dx: "-90px", dy: "-70px" },
  { dx: "80px", dy: "-90px" },
  { dx: "-110px", dy: "20px" },
  { dx: "110px", dy: "30px" },
  { dx: "-60px", dy: "90px" },
  { dx: "70px", dy: "95px" },
  { dx: "0px", dy: "-120px" },
  { dx: "0px", dy: "120px" },
];

export function SunshineGenerator() {
  const [message, setMessage] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [bursting, setBursting] = useState(false);
  const lastIndex = useRef(-1);
  const timer = useRef<number | null>(null);

  const giveSunshine = () => {
    const next = pickSunshineMessage(lastIndex.current);
    lastIndex.current = next.index;
    setMessage(next.text);
    setBurstKey((k) => k + 1);
    setBursting(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setBursting(false), 950);
  };

  return (
    <section className="section sunshine" id="sunshine" aria-labelledby="sunshine-title">
      <div className="container">
        <SceneLabel index="05" name="Pocket Full of Sunshine" />
        <h2 className="section-title" id="sunshine-title" data-reveal style={{ marginTop: "1.2rem" }}>
          {experienceContent.sunshineTitle}
        </h2>
        <p className="section-lede" data-reveal style={{ marginTop: "1rem" }}>
          {experienceContent.sunshineText}
        </p>

        <div
          className={`sunshine-orb-wrap ${bursting ? "is-burst" : ""}`}
          data-reveal
          aria-hidden="true"
        >
          <div className="sunshine-glow" />
          <div className="sunshine-orb" />
          {SPARKS.map((s, i) => (
            <span
              key={`${burstKey}-${i}`}
              className="sunshine-spark"
              style={{ left: "50%", top: "50%", "--dx": s.dx, "--dy": s.dy } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="sunshine-message" aria-live="polite">
          {message ? (
            <p key={burstKey} className="enter">
              {message}
            </p>
          ) : (
            <p style={{ color: "var(--lavender-muted)", fontFamily: "var(--font-body)", fontSize: "1rem" }}>
              Your little surprise is waiting inside.
            </p>
          )}
        </div>

        <button type="button" className="btn btn-primary" onClick={giveSunshine} data-reveal>
          <Sun size={17} aria-hidden="true" />
          <span>{experienceContent.sunshineCta}</span>
        </button>
        <p className="sunshine-hint" data-reveal>
          Press as many times as you like
        </p>
      </div>
    </section>
  );
}
