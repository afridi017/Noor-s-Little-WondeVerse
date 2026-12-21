import { useEffect, useRef, useState } from "react";
import { SceneLabel, SectionHeading } from "../components/common";
import { experienceContent } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

/** Interactive light field: a soft light follows the pointer over abstract shapes. */
function LightField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    const light = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true));
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      light.tx = (e.clientX - rect.left) / rect.width;
      light.ty = (e.clientY - rect.top) / rect.height;
    };
    canvas.addEventListener("pointermove", onMove);

    const shapes = [
      { x: 0.2, y: 0.3, r: 0.09, c: "rgba(255,120,110,0.5)" },
      { x: 0.45, y: 0.55, r: 0.13, c: "rgba(165,139,255,0.45)" },
      { x: 0.7, y: 0.35, r: 0.08, c: "rgba(121,220,203,0.45)" },
      { x: 0.82, y: 0.7, r: 0.11, c: "rgba(255,179,109,0.45)" },
      { x: 0.3, y: 0.78, r: 0.07, c: "rgba(255,247,238,0.35)" },
    ];

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      light.x += (light.tx - light.x) * 0.08;
      light.y += (light.ty - light.y) * 0.08;
      ctx.clearRect(0, 0, w, h);
      // Base grid
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      const step = 44;
      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      // Shapes with distance-based glow
      const lx = light.x * w;
      const ly = light.y * h;
      for (const s of shapes) {
        const sx = s.x * w;
        const sy = s.y * h;
        const dist = Math.hypot(sx - lx, sy - ly);
        const glow = Math.max(0, 1 - dist / (Math.max(w, h) * 0.55));
        const r = s.r * Math.min(w, h) * (1 + glow * 0.5);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = s.c;
        ctx.globalAlpha = 0.35 + glow * 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      // Light halo
      const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, 150);
      grad.addColorStop(0, "rgba(255,247,238,0.22)");
      grad.addColorStop(1, "rgba(255,247,238,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}

export function ArtPlayground() {
  const [morphed, setMorphed] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  return (
    <section className="section playground" id="playground" aria-labelledby="playground-title">
      <div className="container">
        <SceneLabel index="06" name="Art of Small Details" />
        <div style={{ marginTop: "1.2rem" }}>
          <SectionHeading title={experienceContent.playgroundTitle} lede={experienceContent.playgroundText} />
        </div>

        <div className="playground-grid">
          {/* Liquid canvas */}
          <div className="play-card" data-reveal>
            <div className="liquid-bg" aria-hidden="true" />
            <span className="play-card-label">Liquid gradient</span>
          </div>

          {/* Morphing forms */}
          <div className="play-card" data-reveal>
            <div className={`morph-stage ${morphed ? "is-morphed" : ""}`} aria-hidden="true">
              <div className="morph-shape" />
            </div>
            <button
              type="button"
              className="play-small-btn morph-btn"
              aria-pressed={morphed}
              onClick={() => setMorphed((v) => !v)}
            >
              {morphed ? "Rest" : "Morph"}
            </button>
            <span className="play-card-label">Morphing forms</span>
          </div>

          {/* Interactive light field */}
          <div className="play-card play-card-wide" data-reveal>
            <LightField />
            <span className="play-card-label">Interactive light — move your pointer</span>
          </div>

          {/* Kinetic typography */}
          <div className="play-card" data-reveal>
            <div className="kinetic-type" aria-label="Little things can be beautiful.">
              <p className="kt-line" aria-hidden="true">
                {"Little things".split(" ").map((w, i) => (
                  <span key={i} className="kt-word" style={{ marginRight: "0.35em" }}>
                    {w}
                  </span>
                ))}
                <br />
                {"can be beautiful.".split(" ").map((w, i) => (
                  <span key={i} className="kt-word" style={{ marginRight: "0.35em" }}>
                    {w}
                  </span>
                ))}
              </p>
            </div>
            <span className="play-card-label">Kinetic type</span>
          </div>

          {/* Colorful geometry */}
          <div className="play-card" data-reveal>
            <div className={`geometry-stage ${shuffled ? "is-shuffled" : ""}`} aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <rect className="geo-piece" x="30" y="30" width="52" height="52" rx="10" fill="#FF786E" fillOpacity={0.75} />
                <circle className="geo-piece" cx="140" cy="56" r="26" fill="#A58BFF" fillOpacity={0.75} />
                <path className="geo-piece" d="M60 150 L100 105 L140 150 Z" fill="#79DCCB" fillOpacity={0.75} />
                <rect className="geo-piece" x="120" y="115" width="40" height="40" rx="20" fill="#FFB36D" fillOpacity={0.8} />
                <circle className="geo-piece" cx="100" cy="100" r="14" fill="#FFF7EE" fillOpacity={0.9} />
              </svg>
            </div>
            <button
              type="button"
              className="play-small-btn morph-btn"
              aria-pressed={shuffled}
              onClick={() => setShuffled((v) => !v)}
            >
              {shuffled ? "Gather" : "Scatter"}
            </button>
            <span className="play-card-label">Colorful geometry</span>
          </div>
        </div>
      </div>
    </section>
  );
}
