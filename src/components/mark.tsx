/** Shakshi's mark: an ink diamond with a blue core. Same family as the other
 *  FynoLabs team sites (white tile, one ink outline shape, one blue accent). */
export function Mark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className={className}>
      <path
        d="M16 3.2 28.8 16 16 28.8 3.2 16Z"
        fill="none"
        stroke="#191c24"
        strokeWidth="2.25"
        strokeLinejoin="round"
      />
      <path d="M16 10.4 21.6 16 16 21.6 10.4 16Z" fill="#205ff3" />
    </svg>
  );
}
