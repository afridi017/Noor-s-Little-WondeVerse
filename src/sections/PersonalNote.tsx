import { useEffect, useState } from "react";
import { BookOpen, RotateCcw } from "lucide-react";
import { SceneLabel } from "../components/common";
import { personalNote } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function PersonalNote() {
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const reducedMotion = useReducedMotion();

  // Progressive line-by-line reveal; skipped entirely under reduced motion.
  useEffect(() => {
    if (!open) {
      setVisibleCount(0);
      return;
    }
    if (reducedMotion) {
      setVisibleCount(personalNote.lines.length);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setVisibleCount(i);
      if (i >= personalNote.lines.length) window.clearInterval(id);
    }, 650);
    return () => window.clearInterval(id);
  }, [open, reducedMotion]);

  const revealAll = () => setVisibleCount(personalNote.lines.length);

  return (
    <section className="section note-section" id="note" aria-labelledby="note-title">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <SceneLabel index="07" name="A Little Note for Noor" />
          <h2 className="section-title" id="note-title" data-reveal style={{ margin: "1.2rem auto 0" }}>
            A little note, just for you.
          </h2>
        </div>

        <div className="note-paper" data-reveal>
          <p className="note-greeting">{personalNote.greeting}</p>
          <div className="note-lines">
            {personalNote.lines.map((line, i) => (
              <p key={i} className={`note-line ${i < visibleCount ? "is-visible" : ""}`}>
                {line}
              </p>
            ))}
          </div>
          <p className="note-signature">{personalNote.signature}</p>
        </div>

        <div className="note-actions" data-reveal>
          {!open ? (
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              <BookOpen size={17} aria-hidden="true" />
              <span>Open the note</span>
            </button>
          ) : (
            <>
              {visibleCount < personalNote.lines.length && (
                <button type="button" className="btn btn-ghost" onClick={revealAll}>
                  <span>Read the whole note</span>
                </button>
              )}
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Close the note</span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
