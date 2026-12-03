import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { BRAND_PHOTOS } from '../../lib/branding'
import { SECTION_IDS, whatsAppUrl } from '../../lib/constants'
import { Button } from '../ui/Button'
import { GoldCurves } from '../ui/GoldCurves'
import { DURATION, EASE_OUT } from '../../lib/motion'
import { SectionLabel } from '../ui/SectionLabel'

export function HeroSection() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative min-h-[100svh] overflow-hidden bg-navy text-white"
    >
      <div className="absolute inset-0 bg-navy" aria-hidden />

      {/* Retrato com zoom — dominante à direita (desktop) */}
      <motion.div
        className="absolute inset-0 md:inset-y-0 md:left-[36%] md:right-0"
        initial={reduced ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.35, ease: EASE_OUT }}
      >
        <img
          src={BRAND_PHOTOS.hero}
          alt="Profissional em ambiente corporativo"
          className="h-full w-full scale-110 object-cover object-[62%_22%] md:scale-[1.18] md:object-[48%_18%]"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>

      {/* Degradês: texto à esquerda legível; rosto visível à direita */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/50 to-navy/90 md:bg-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 hidden bg-gradient-to-r from-navy from-0% via-navy/97 via-[34%] to-navy/5 to-[72%] md:block lg:via-[38%]"
        aria-hidden
      />
      <div
        className="absolute inset-0 hidden bg-gradient-to-l from-transparent from-0% via-transparent via-[55%] to-navy/25 to-100% md:block"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent"
        aria-hidden
      />

      <GoldCurves className="pointer-events-none absolute right-[6%] top-[20%] z-[1] hidden h-[min(38vh,340px)] w-[min(38vh,340px)] opacity-35 lg:block" />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-10 pt-[6.5rem] md:px-8 md:pt-36 lg:max-w-none lg:px-12 xl:px-16">
          <div className="w-full max-w-2xl lg:max-w-[34rem] xl:max-w-[38rem]">
            <motion.p
              className="text-xs font-bold uppercase tracking-[0.32em] text-gold"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.normal, delay: 0.12, ease: EASE_OUT }}
            >
              Consultoria em gestão de pessoas
            </motion.p>

            <motion.h1
              className="mt-5 font-display text-[2.5rem] leading-[1.06] tracking-tight md:text-5xl lg:text-[3.5rem] xl:text-6xl"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.slow, delay: 0.28, ease: EASE_OUT }}
            >
              Pessoas bem geridas.
              <span className="mt-1 block text-gold">Resultados que crescem.</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-lg text-base leading-relaxed text-white/78 md:text-lg"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.normal, delay: 0.45, ease: EASE_OUT }}
            >
              Apoiamos empresas a atrair, desenvolver e reter os talentos certos, com soluções
              estratégicas de gestão de pessoas que acompanham o crescimento do seu negócio.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.normal, delay: 0.62, ease: EASE_OUT }}
            >
              <Button
                href={whatsAppUrl()}
                variant="gold"
                showArrow
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale com um especialista
              </Button>
              <Button href={`#${SECTION_IDS.solutions}`} variant="ghost">
                Conheça nossas soluções
              </Button>
            </motion.div>

            <motion.div
              className="mt-12 hidden border-l border-gold/35 pl-5 lg:block"
              initial={reduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85, duration: DURATION.normal, ease: EASE_OUT }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Gestão estratégica
              </p>
              <p className="mt-1 font-display text-xl text-white/90">
                Pessoas · Estratégia · Resultados
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="mx-auto flex w-full max-w-7xl items-end justify-between px-5 pb-8 md:px-8 lg:px-12 xl:px-16"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: DURATION.normal, ease: EASE_OUT }}
        >
          <SectionLabel index="01" title="Apresentação" />
          <a
            href={`#${SECTION_IDS.solutions}`}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/55 transition-colors hover:text-gold"
            aria-label="Ir para soluções"
          >
            <span className="hidden sm:inline">Explorar</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}