import { services } from '../../data/content'
import { SECTION_IDS } from '../../lib/constants'
import { cn } from '../../lib/cn'
import { InViewMotion } from '../ui/InViewMotion'
import { SectionLabel } from '../ui/SectionLabel'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'

export function SolutionsSection() {
  return (
    <section
      id={SECTION_IDS.solutions}
      className="relative bg-off-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <InViewMotion className="max-w-2xl" duration="normal">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">
            Nossas soluções
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl lg:text-[2.65rem]">
            O cuidado com pessoas que sua empresa precisa.
          </h2>
        </InViewMotion>

        <StaggerReveal className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <article
                  className={cn(
                    'group h-full rounded-2xl border border-navy/8 bg-white p-7 shadow-[0_20px_60px_-40px_rgba(8,26,50,0.35)] transition-all duration-500',
                    'hover:-translate-y-1 hover:border-gold/35 hover:shadow-[0_28px_70px_-36px_rgba(198,165,116,0.35)]',
                  )}
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-colors group-hover:bg-gold/15">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{service.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerReveal>

        <InViewMotion className="mt-16" variant="fade" duration="normal">
          <SectionLabel index="02" title="Serviços" />
        </InViewMotion>
      </div>
    </section>
  )
}