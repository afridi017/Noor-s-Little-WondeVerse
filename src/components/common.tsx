import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function Button({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  variant?: "primary" | "ghost";
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="btn-icon" size={17} aria-hidden="true" />
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

export function SceneLabel({ index, name }: { index: string; name: string }) {
  return (
    <span className="eyebrow" data-reveal>
      Scene {index} — {name}
    </span>
  );
}

export function SectionHeading({
  title,
  lede,
  align = "left",
}: {
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  return (
    <div style={align === "center" ? { textAlign: "center" } : undefined}>
      <h2 className="section-title" data-reveal>
        {title}
      </h2>
      {lede && (
        <p className="section-lede" data-reveal style={{ marginTop: "1rem" }}>
          {lede}
        </p>
      )}
    </div>
  );
}
