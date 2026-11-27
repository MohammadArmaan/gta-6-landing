import { cn } from "@/lib/utils";

/** Five devil faces, from mildly bad to stone cold, drawn for this project. */
const looks = [
  { skin: "#fbe3a3", horn: "#c9873d", eye: "#2b1c14" },
  { skin: "#f6c294", horn: "#c47a35", eye: "#2b1c14" },
  { skin: "#a275e8", horn: "#5b34a8", eye: "#1d0b36" },
  { skin: "#9396bd", horn: "#5f6490", eye: "#d8192f" },
  { skin: "#5d6672", horn: "#3a414b", eye: "#0b0d10" },
];

export function DevilFace({ level, className }: { level: 1 | 2 | 3 | 4 | 5; className?: string }) {
  const { skin, horn, eye } = looks[level - 1];
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden>
      <g stroke="#241a33" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M13 26C5 21 6 10 10 6c1 8 7 9 13 11z" fill={horn} />
        <path d="M51 26c8-5 7-16 3-20-1 8-7 9-13 11z" fill={horn} />
        <circle cx="32" cy="36" r="24" fill={skin} />
      </g>
      <path d="M17 28l12 6M47 28l-12 6" stroke="#241a33" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="23" cy="37" rx="4" ry="2.8" fill={eye} />
      <ellipse cx="41" cy="37" rx="4" ry="2.8" fill={eye} />
      {level === 3 ? (
        <>
          <rect x="22" y="45" width="20" height="7" rx="2" fill="#fff" stroke="#241a33" strokeWidth="2.5" />
          <path d="M29 45v7M35 45v7" stroke="#241a33" strokeWidth="1.5" />
        </>
      ) : (
        <path
          d={level < 3 ? (level === 1 ? "M24 49h16" : "M23 51q9-7 18 0") : "M24 50q8-3 16 0"}
          fill="none"
          stroke="#241a33"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
      {level === 5 && <path d="M32 13v14l-7 8M32 27l8 9M32 60V50" fill="none" stroke="#3a414b" strokeWidth="2" />}
    </svg>
  );
}

const names = ["Entirely innocent", "Petty trouble", "Known to police", "Dangerous", "Most wanted", "Legend"];

export function Menace({ level, className }: { level: 0 | 1 | 2 | 3 | 4 | 5; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)} role="img" aria-label={`Criminal rating ${level} of 5: ${names[level]}`}>
      {level === 0 ? (
        <span className="text-3xl">👶😇</span>
      ) : (
        ([1, 2, 3, 4, 5] as const).map((n) => (
          <DevilFace key={n} level={n} className={n > level ? "opacity-20 grayscale" : undefined} />
        ))
      )}
      <span className="ml-2 text-xs tracking-[0.18em] uppercase">{names[level]}</span>
    </div>
  );
}
