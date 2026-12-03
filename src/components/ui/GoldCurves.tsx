import { cn } from '../../lib/cn'

type GoldCurvesProps = {
  className?: string
}

/** Curvas finas inspiradas no símbolo da marca. */
export function GoldCurves({ className }: GoldCurvesProps) {
  return (
    <svg
      className={cn('pointer-events-none text-gold', className)}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden
    >
      <path
        d="M20 200 C 120 80, 280 80, 380 200"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      <path
        d="M40 220 C 140 100, 260 100, 360 220"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.22"
      />
      <path
        d="M80 240 C 160 160, 240 160, 320 240"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.18"
      />
    </svg>
  )
}