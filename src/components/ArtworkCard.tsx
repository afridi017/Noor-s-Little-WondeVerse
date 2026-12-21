import { useState } from "react";
import { Plus } from "lucide-react";
import type { Artwork } from "../data/artworks";

/** Original SVG compositions — one unique visual identity per artwork. */
function ArtworkVisual({ visual, accent, secondary }: { visual: Artwork["visual"]; accent: string; secondary: string }) {
  const common = {
    fill: "none",
    stroke: accent,
    strokeWidth: 2,
  } as const;

  switch (visual) {
    case "bloom":
      return (
        <svg className="art-svg" viewBox="0 0 200 200" aria-hidden="true">
          <g className="spin-slow">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path
                key={a}
                d="M100 100 C 118 78, 118 52, 100 34 C 82 52, 82 78, 100 100 Z"
                fill={accent}
                fillOpacity={0.22}
                stroke={secondary}
                strokeWidth={1.4}
                transform={`rotate(${a} 100 100)`}
              />
            ))}
          </g>
          <circle cx="100" cy="100" r="16" fill={secondary} fillOpacity={0.85} className="pulse-soft" />
        </svg>
      );
    case "perspective":
      return (
        <svg className="art-svg" viewBox="0 0 220 160" aria-hidden="true">
          <g className="float-slow">
            <rect x="40" y="30" width="90" height="90" rx="10" fill={accent} fillOpacity={0.16} stroke={accent} strokeWidth={1.6} />
            <rect x="70" y="48" width="90" height="90" rx="10" fill={secondary} fillOpacity={0.14} stroke={secondary} strokeWidth={1.6} />
            <rect x="100" y="66" width="90" height="90" rx="10" fill="#FFF7EE" fillOpacity={0.1} stroke="#FFF7EE" strokeWidth={1.4} />
            <circle cx="145" cy="100" r="14" fill={accent} fillOpacity={0.5} />
          </g>
        </svg>
      );
    case "joy":
      return (
        <svg className="art-svg" viewBox="0 0 220 160" aria-hidden="true">
          <defs>
            <linearGradient id="joyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={accent} />
              <stop offset="0.5" stopColor={secondary} />
              <stop offset="1" stopColor="#A58BFF" />
            </linearGradient>
          </defs>
          <path d="M10 110 C 50 40, 90 140, 120 80 S 180 30, 210 90 L 210 160 L 10 160 Z" fill="url(#joyGrad)" fillOpacity={0.55} className="pulse-soft" />
          <path d="M10 130 C 60 80, 100 150, 140 105 S 190 60, 210 110" {...common} strokeWidth={2.4} />
          <circle cx="70" cy="60" r="10" fill={secondary} fillOpacity={0.7} />
          <circle cx="150" cy="48" r="7" fill={accent} fillOpacity={0.8} />
        </svg>
      );
    case "brilliant":
      return (
        <svg className="art-svg" viewBox="0 0 180 180" aria-hidden="true">
          <circle cx="90" cy="90" r="52" fill="none" stroke={accent} strokeOpacity={0.35} strokeWidth={1.2} />
          <circle cx="90" cy="90" r="34" fill="none" stroke={accent} strokeOpacity={0.6} strokeWidth={1.4} />
          <circle cx="90" cy="90" r="16" fill={accent} className="pulse-soft" />
          <path d="M90 12 L 90 30 M90 150 L 90 168 M12 90 L 30 90 M150 90 L 168 90" stroke={secondary} strokeWidth={2} strokeLinecap="round" />
        </svg>
      );
    case "curious":
      return (
        <svg className="art-svg" viewBox="0 0 200 200" aria-hidden="true">
          <g className="spin-slow">
            <path d="M100 30 L 130 85 L 100 140 L 70 85 Z" fill={accent} fillOpacity={0.3} stroke={accent} strokeWidth={2} />
            <path d="M100 55 L 118 90 L 100 125 L 82 90 Z" fill={secondary} fillOpacity={0.35} stroke={secondary} strokeWidth={1.6} />
          </g>
          <circle cx="100" cy="90" r="8" fill="#FFF7EE" className="pulse-soft" />
          <circle cx="160" cy="45" r="5" fill={secondary} />
          <circle cx="42" cy="150" r="4" fill={accent} />
        </svg>
      );
    case "ordinary":
      return (
        <svg className="art-svg" viewBox="0 0 220 150" aria-hidden="true">
          <rect x="20" y="45" width="80" height="80" rx="14" fill={accent} fillOpacity={0.2} stroke={accent} strokeWidth={1.6} />
          <rect x="60" y="30" width="80" height="80" rx="14" fill={secondary} fillOpacity={0.16} stroke={secondary} strokeWidth={1.6} />
          <rect x="100" y="45" width="80" height="80" rx="14" fill="#FFF7EE" fillOpacity={0.1} stroke="#FFF7EE" strokeWidth={1.4} />
          <circle cx="140" cy="85" r="10" fill={accent} fillOpacity={0.65} className="float-slow" />
        </svg>
      );
  }
}

export function ArtworkCard({ artwork }: { artwork: Artwork }) {
  const [open, setOpen] = useState(false);
  const msgId = `artwork-msg-${artwork.id}`;

  return (
    <article
      className={`artwork ${open ? "is-active" : ""}`}
      data-span={artwork.span}
      data-reveal
      style={{ "--art-accent": artwork.accent } as React.CSSProperties}
      aria-labelledby={`artwork-title-${artwork.id}`}
    >
      <div className="artwork-visual">
        <ArtworkVisual visual={artwork.visual} accent={artwork.accent} secondary={artwork.secondary} />
      </div>
      <div className="artwork-meta">
        <div>
          <span className="artwork-number">Nº {artwork.number}</span>
          <h3 className="artwork-title" id={`artwork-title-${artwork.id}`}>
            {artwork.title}
          </h3>
        </div>
        <button
          type="button"
          className="artwork-toggle"
          aria-expanded={open}
          aria-controls={msgId}
          aria-label={`${open ? "Hide" : "Reveal"} the message for ${artwork.title}`}
          onClick={() => setOpen((v) => !v)}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
      <div id={msgId} className={`artwork-message ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <span className="msg-label">A little note</span>
        <p>{artwork.message}</p>
      </div>
    </article>
  );
}
