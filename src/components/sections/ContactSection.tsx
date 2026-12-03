import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react'
import { navLinks } from '../../data/content'
import {
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  SECTION_IDS,
  whatsAppUrl,
} from '../../lib/constants'
import { Button } from '../ui/Button'
import { GoldCurves } from '../ui/GoldCurves'
import { InViewMotion } from '../ui/InViewMotion'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'
import { Logo } from '../ui/Logo'
import { SectionLabel } from '../ui/SectionLabel'
import { SocialIcon } from '../ui/SocialIcon'

const footerLinks = [
  ...navLinks,
  { label: 'Contato', href: `#${SECTION_IDS.contact}` },
] as const

const highlights = [
  'Primeiro contato direto, sem formulários longos',
  'Diagnóstico do momento e das necessidades da empresa',
  'Proposta alinhada ao tamanho e ao ritmo do seu negócio',
] as const

export function ContactSection() {
  const year = new Date().getFullYear()

  return (
    <section id={SECTION_IDS.contact} className="relative overflow-hidden bg-navy text-white">
      <GoldCurves className="pointer-events-none absolute -right-20 top-0 h-96 w-96 opacity-30" />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-navy-light/30 blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <InViewMotion className="lg:col-span-7" variant="up" duration="normal">
            <SectionLabel index="04" title="Contato" />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Vamos crescer juntos?
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl lg:text-[2.65rem]">
              Sua empresa cresceu.
              <span className="mt-2 block text-gold">
                A gestão de pessoas não precisa depender de você.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Conheça nossas soluções e descubra como a Essência pode apoiar o crescimento do seu
              negócio com consultoria próxima e estratégica.
            </p>

            <StaggerReveal className="mt-10 space-y-4" stagger={0.14}>
              {highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex gap-3 text-sm text-white/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                    </span>
                    {item}
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </InViewMotion>

          <InViewMotion className="lg:col-span-5" variant="scale" duration="normal" delay={0.18}>
            <ContactCard />
          </InViewMotion>
        </div>

        <ContactFooter year={year} />
      </div>
    </section>
  )
}

function ContactCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-[inset_0_1px_0_0_rgba(198,165,116,0.15)] backdrop-blur-sm md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Fale com a Essência</p>
      <p className="mt-3 text-sm leading-relaxed text-white/65">
        O caminho mais rápido é o WhatsApp. Responderemos com atenção e objetividade.
      </p>

      <div className="mt-7">
        <Button
          href={whatsAppUrl()}
          variant="gold"
          showArrow
          className="w-full justify-center sm:w-auto"
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversar pelo WhatsApp
        </Button>
      </div>

      <div className="my-7 h-px bg-white/10" aria-hidden />

      <a
        href={`mailto:${EMAIL}`}
        className="flex items-center gap-3 rounded-xl border border-transparent px-1 py-2 text-sm text-white/85 transition-colors hover:border-white/10 hover:text-gold"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
          <Mail className="h-4 w-4 text-gold" aria-hidden />
        </span>
        <span className="min-w-0 break-all">{EMAIL}</span>
      </a>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-xs font-medium uppercase tracking-widest text-white/45">Redes</span>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gold transition-colors hover:border-gold/50 hover:bg-white/5"
          aria-label="Instagram"
        >
          <SocialIcon name="instagram" className="h-[1.125rem] w-[1.125rem]" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gold transition-colors hover:border-gold/50 hover:bg-white/5"
          aria-label="LinkedIn"
        >
          <SocialIcon name="linkedin" className="h-[1.125rem] w-[1.125rem]" />
        </a>
      </div>
    </div>
  )
}

function ContactFooter({ year }: { year: number }) {
  return (
    <div className="mt-16 border-t border-white/10 pt-14 md:mt-20 md:pt-16">
      <StaggerReveal className="grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-14" stagger={0.15}>
        <StaggerItem className="md:col-span-5 lg:col-span-4">
          <Logo variant="full" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            Consultoria estratégica em gestão de pessoas — recrutamento, desenvolvimento de
            lideranças e estruturação de RH.
          </p>
        </StaggerItem>

        <StaggerItem className="md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Navegação</p>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/80 transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </StaggerItem>

        <StaggerItem className="md:col-span-4 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Atendimento</p>
          <p className="mt-5 text-sm leading-relaxed text-white/65">
            Atuamos com empresas que buscam profissionalizar a gestão de pessoas sem perder
            proximidade e flexibilidade.
          </p>
          <a
            href={whatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-opacity hover:opacity-80"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Iniciar conversa
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </StaggerItem>
      </StaggerReveal>

      <InViewMotion className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between" variant="fade" duration="normal">
        <p>© {year} Essência Gestão de Pessoas. Todos os direitos reservados.</p>
        <p className="tracking-wide">Pessoas · Carreiras · Resultados</p>
      </InViewMotion>
    </div>
  )
}