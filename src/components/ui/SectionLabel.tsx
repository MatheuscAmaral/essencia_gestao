import { cn } from '../../lib/cn'

type SectionLabelProps = {
  index: string
  title: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionLabel({
  index,
  title,
  className,
  align = 'left',
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        'text-xs font-semibold uppercase tracking-[0.28em] text-gold',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {index} — {title}
    </p>
  )
}