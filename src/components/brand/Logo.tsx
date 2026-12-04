import { tokens } from '../../tokens'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill={tokens.color.accent} />
        <ellipse cx="24" cy="24" rx="18" ry="7.5" transform="rotate(-28 24 24)" stroke={tokens.color.onAccent} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="10" stroke={tokens.color.onAccent} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="4" fill={tokens.color.onAccent} />
        <circle cx="25.5" cy="22.5" r="1.3" fill={tokens.color.accent} />
        <path d="M24 5v5M24 38v5M5 24h5M38 24h5" stroke={tokens.color.onAccent} strokeWidth="1.5" />
      </svg>
      {!compact && <span className="min-w-0">
        <span className="block truncate text-lg font-semibold tracking-[0.16em]" style={{ fontFamily: tokens.font.heading }}>GOD&apos;S EYE</span>
        <span className="block text-[10px] uppercase tracking-[0.22em] opacity-70">Public perspective</span>
      </span>}
    </span>
  )
}
