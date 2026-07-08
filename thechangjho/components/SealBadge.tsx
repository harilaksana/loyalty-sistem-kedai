type SealBadgeProps = {
  points: number;
};

// The signature element: a hand-stamped ink seal, the kind you'd find
// pressed onto a dim sum order chit — rotated slightly off-axis, as if
// pressed by hand rather than printed by a machine.
export default function SealBadge({ points }: SealBadgeProps) {
  return (
    <div className="relative inline-flex h-32 w-32 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 140 140"
        className="absolute inset-0 h-full w-full -rotate-[6deg] drop-shadow-[0_6px_14px_rgba(140,44,34,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <filter id="inkTexture">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
          </filter>
        </defs>
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="#B23A2E"
          filter="url(#inkTexture)"
        />
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="none"
          stroke="#D9AE5F"
          strokeWidth="2.5"
          filter="url(#inkTexture)"
        />
        <circle
          cx="70"
          cy="70"
          r="54"
          fill="none"
          stroke="#D9AE5F"
          strokeWidth="1"
          strokeDasharray="1 5"
          filter="url(#inkTexture)"
        />
      </svg>
      <div className="relative flex -rotate-[6deg] flex-col items-center justify-center text-center">
        <span className="font-mono text-3xl font-bold leading-none text-gold-light">
          {points}
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/90">
          Poin
        </span>
      </div>
    </div>
  );
}
