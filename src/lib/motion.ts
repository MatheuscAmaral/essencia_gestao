/** Presets suaves (expo ease-out). */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const

export const VIEWPORT = {
  once: true,
  amount: 0.15,
  margin: '-40px 0px -20px 0px',
} as const

export const DURATION = {
  fast: 0.65,
  normal: 0.82,
  slow: 0.95,
} as const

export const STAGGER = {
  default: 0.12,
  tight: 0.09,
} as const