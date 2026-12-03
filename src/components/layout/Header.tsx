import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../../data/content'
import { useHeaderSolid } from '../../hooks/useHeaderSolid'
import { SECTION_IDS } from '../../lib/constants'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Header() {
  const solid = useHeaderSolid(48)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid
          ? 'border-b border-white/10 bg-navy/95 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.45)] backdrop-blur-lg'
          : 'border-b border-white/[0.07] bg-navy/45 backdrop-blur-md',
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div
          className={cn(
            'grid min-h-[4.5rem] grid-cols-[1fr_auto] items-center gap-4 py-2 sm:min-h-[4.85rem] sm:py-2.5',
            'md:grid-cols-[auto_1fr_auto] md:gap-8',
          )}
        >
          <div className="flex min-w-0 items-center justify-start md:pr-4">
            <Logo variant="header" />
          </div>

          <nav
            className="hidden items-center justify-center gap-10 md:flex"
            aria-label="Principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium tracking-wide text-white/85 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:text-gold hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <Button
              href={`#${SECTION_IDS.contact}`}
              variant="outline-gold"
              className="hidden px-5 py-2.5 text-xs md:inline-flex"
            >
              Fale conosco
            </Button>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold/50 hover:text-gold md:hidden"
              aria-expanded={open}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  )
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="border-t border-white/10 bg-navy/98 px-5 py-6 backdrop-blur-lg md:hidden">
      <nav className="flex flex-col gap-4" aria-label="Menu mobile">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-lg font-medium text-white"
            onClick={onNavigate}
          >
            {link.label}
          </a>
        ))}
        <a
          href={`#${SECTION_IDS.contact}`}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-gold/60 bg-transparent px-6 py-3.5 text-sm font-semibold text-white"
          onClick={onNavigate}
        >
          Fale conosco
        </a>
      </nav>
    </div>
  )
}