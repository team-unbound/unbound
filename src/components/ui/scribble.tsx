/** A word with a hand-drawn underline that draws itself once. */
export function Scribble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -bottom-[0.08em] left-0 h-[0.18em] w-full"
      >
        <path
          d="M2 7 C 25 3, 55 2, 98 4 M 14 9 C 40 7, 65 6, 88 8"
          pathLength={1}
          className="scribble"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
