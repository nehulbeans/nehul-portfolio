export default function GardenSprite({ sprite, scale = 1, delay = 0, className = "" }) {
  const w = sprite.w * scale;
  const h = sprite.h * scale;
  const strip = w * 12;

  return (
    <div
      aria-hidden="true"
      className={`garden-sprite ${className}`}
      style={{
        width: w,
        height: h,
        backgroundImage: `url(${sprite.url})`,
        backgroundSize: `${strip}px ${h}px`,
        "--strip-end": `-${strip}px`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}
