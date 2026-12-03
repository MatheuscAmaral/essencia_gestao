import { BRAND_LOGOS } from '../../lib/branding'
import { cn } from '../../lib/cn'

type LogoProps = {
  className?: string
  /** `full` = marca completa; `header` = mesma arte, tamanho para navegação. */
  variant?: 'header' | 'full'
}

const NATURAL = {
  width: 1022,
  height: 781,
} as const

export function Logo({ className, variant = 'header' }: LogoProps) {
  return (
    <a
      href="#apresentacao"
      className={cn(
        'group inline-flex shrink-0 items-center justify-center overflow-visible outline-none',
        className,
      )}
      aria-label="Essência Gestão de Pessoas — início"
    >
      <img
        src={BRAND_LOGOS.full}
        alt="Essência Gestão de Pessoas"
        className={cn(
          'block w-auto max-w-none object-contain object-left transition-opacity duration-300 group-hover:opacity-90',
          variant === 'header' &&
            'h-[3.25rem] sm:h-[3.5rem] md:h-[3.85rem]',
          variant === 'full' && 'h-[4.5rem] sm:h-24 md:h-[6.5rem]',
        )}
        width={NATURAL.width}
        height={NATURAL.height}
        decoding="async"
        fetchPriority={variant === 'header' ? 'high' : 'low'}
      />
    </a>
  )
}