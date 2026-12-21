import { useEffect, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { scenes, experienceContent } from "../data/content";
import { useScrollProgress } from "../hooks/useScrollProgress";

export function Navigation() {
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(scenes[0]);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Track current section via IntersectionObserver.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = scenes.find((s) => s.id === entry.target.id);
            if (found) setCurrent(found);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    scenes.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Escape closes; focus returns to the toggle button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <header className="nav">
        <a className="wordmark" href="#opening" aria-label="Back to the beginning">
          <span className="wordmark-dot" aria-hidden="true" />
          {experienceContent.title}
        </a>
        <button
          ref={btnRef}
          type="button"
          className="nav-scene-btn"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-scene-index">{current.index}</span>
          <span>{current.name}</span>
          {open ? <X size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
        </button>
      </header>
      {open && (
        <nav className="nav-panel" ref={panelRef} aria-label="Experience scenes">
          {scenes.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={s.id === current.id ? "is-current" : ""}
              aria-current={s.id === current.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="panel-index">{s.index}</span>
              <span>{s.name}</span>
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
