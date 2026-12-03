import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'gold' | 'ghost' | 'outline-gold' | 'navy'

const variants: Record<Variant, string> = {
  gold:
    'bg-gold text-navy hover:bg-gold-muted shadow-[0_12px_40px_-12px_rgba(198,165,116,0.55)]',
  ghost:
    'border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/45 hover:bg-white/10',
  'outline-gold':
    'border border-gold/60 bg-transparent text-white hover:border-gold hover:bg-gold/10',
  navy: 'border border-gold/50 bg-navy text-white hover:bg-navy-light',
}

type BaseProps = {
  variant?: Variant
  showArrow?: boolean
  children: ReactNode
  className?: string
}

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type AsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Button({
  variant = 'gold',
  showArrow = false,
  children,
  className,
  href,
  ...rest
}: AsButton | AsLink) {
  const styles = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
    variants[variant],
    className,
  )

  const content = (
    <>
      {children}
      {showArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />}
    </>
  )

  if (href) {
    return (
      <a className={styles} href={href} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={styles}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}