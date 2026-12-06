/* Smooth "Star Rotate": the outline star turns continuously, the filled star
   counter-rotates, and its fill blends through the palette (see globals.css). */
const D = "M32 0C33.7398 16.9001 47.0999 30.2602 64 32C47.0999 33.7398 33.7398 47.0999 32 64C30.2602 47.0999 16.9001 33.7398 0 32C16.9001 30.2602 30.2602 16.9001 32 0Z";

export function SpinningStar({ className = "size-12" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative ${className}`}>
      <svg viewBox="0 0 64 64" className="star-outline absolute inset-0 size-full overflow-visible">
        <path d={D} fill="none" stroke="#ffe14a" strokeWidth="2.5" transform="translate(-12.8 -12.8) scale(1.4)" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 0 64 64" className="star-inner absolute inset-[18%] overflow-visible">
        <path d={D} />
      </svg>
    </div>
  );
}
