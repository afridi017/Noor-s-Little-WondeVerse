/** CSS-based visual fallback when WebGL is unavailable. */
export function SceneFallback({ label }: { label: string }) {
  return (
    <div className="fallback-sculpture" role="img" aria-label={label}>
      <div className="fallback-rings" aria-hidden="true" />
      <div className="fallback-core" aria-hidden="true" />
    </div>
  );
}
