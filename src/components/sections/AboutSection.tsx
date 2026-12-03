import { ArrowUpRight } from 'lucide-react'
import { pillars } from '../../data/content'
import { BRAND_PHOTOS } from '../../lib/branding'
import { SECTION_IDS } from '../../lib/constants'
import { InViewMotion } from '../ui/InViewMotion'
import { SectionLabel } from '../ui/SectionLabel'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'

export function AboutSection() {
  return (
    <section id={SECTION_IDS.about} className="bg-white pb-16 pt-20 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <InViewMotion className="relative order-2 lg:order-1" variant="left" duration="normal">
            <img
              src={BRAND_PHOTOS.about}
              alt="Equipe Essência em atendimento consultivo"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-[0_28px_80px_-32px_rgba(8,26,50,0.35)]"
              loading="lazy"
            />
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-32 w-32 rounded-full border border-gold/25 lg:block"
              aria-hidden
            />
          </InViewMotion>

          <InViewMotion className="order-1 lg:order-2" variant="left" duration="normal" delay={0.14}>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">
              Conheça nossa essência
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
              Desenvolvendo pessoas, fortalecendo organizações.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              A Essência nasceu com o propósito de aproximar a gestão de pessoas da realidade das
              empresas.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Acreditamos que organizações crescem de forma sustentável quando investem nas pessoas
              certas, em lideranças preparadas e em processos bem estruturados.
            </p>
            <a
              href={`#${SECTION_IDS.contact}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-gold"
            >
              Conheça a Essência
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </InViewMotion>
        </div>

        <StaggerReveal className="mt-16 grid gap-10 border-t border-navy/10 pt-12 sm:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <StaggerItem key={pillar.label}>
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 text-gold">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </div>
                  <p className="text-sm font-semibold text-navy">{pillar.label}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerReveal>

        <InViewMotion className="mt-12" variant="fade" duration="normal">
          <SectionLabel index="03" title="Sobre a empresa" />
        </InViewMotion>
      </div>
    </section>
  )
}