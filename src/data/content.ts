import {
  Fingerprint,
  HandHeart,
  Lightbulb,
  Network,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  title: string
  description: string
  icon: LucideIcon
}

export type Pillar = {
  label: string
  icon: LucideIcon
}

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Soluções', href: '#solucoes' },
] as const

export const services: Service[] = [
  {
    title: 'Recrutamento e seleção',
    description:
      'Encontre os profissionais certos para vagas estratégicas e operacionais, alinhados às necessidades do seu negócio.',
    icon: Users,
  },
  {
    title: 'Desenvolvimento de líderes e equipes',
    description:
      'Treinamentos, palestras corporativas, feedbacks e acompanhamento para desenvolver pessoas.',
    icon: TrendingUp,
  },
  {
    title: 'Estruturação de processos de RH',
    description:
      'Organização de cargos, salários, políticas internas e rotinas de gestão de pessoas.',
    icon: Network,
  },
  {
    title: 'Soluções personalizadas',
    description:
      'Consultoria adaptada às necessidades, aos desafios e ao momento de crescimento da sua empresa.',
    icon: Lightbulb,
  },
]

export const pillars: Pillar[] = [
  { label: 'Atendimento humanizado', icon: HandHeart },
  { label: 'Soluções personalizadas', icon: Fingerprint },
  { label: 'Foco em resultados', icon: Target },
]