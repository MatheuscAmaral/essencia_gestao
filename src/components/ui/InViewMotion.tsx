import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { DURATION, EASE_OUT, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/cn'

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale'

type InViewMotionProps = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: RevealVariant
  /** Duração em segundos (padrão: normal). */
  duration?: 'fast' | 'normal'
} & Pick<HTMLMotionProps<'div'>, 'id'>

const offsets: Record<RevealVariant, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  down: { y: -22 },
  left: { x: -30 },
  right: { x: 30 },
  fade: {},
  scale: { scale: 0.94 },
}

export function InViewMotion({
  children,
  className,
  delay = 0,
  variant = 'up',
  duration = 'normal',
  id,
}: InViewMotionProps) {
  const reduced = usePrefersReducedMotion()
  const offset = offsets[variant]
  const dur = DURATION[duration]

  if (reduced) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    )
  }

  const initial = {
    opacity: 0,
    ...offset,
  }

  const animate = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  }

  return (
    <motion.div
      id={id}
      className={cn(className)}
      initial={initial}
      whileInView={animate}
      viewport={VIEWPORT}
      transition={{ duration: dur, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}