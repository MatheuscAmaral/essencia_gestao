import aboutPhoto from '../assets/about.jpg'
import heroPhoto from '../assets/hero.jpg'

/** Fotos institucionais (substitua os arquivos em `src/assets`). */
export const BRAND_PHOTOS = {
  hero: heroPhoto,
  about: aboutPhoto,
} as const

/** Logos extraídos da arte oficial (PNG com fundo transparente). */
export const LOGO_VERSION = '4'

export const BRAND_LOGOS = {
  full: `/images/logo-essencia.png?v=${LOGO_VERSION}`,
  header: `/images/logo-header.png?v=${LOGO_VERSION}`,
  mark: `/images/logo-mark.png?v=${LOGO_VERSION}`,
  opaque: '/images/logo-essencia-opaque.png',
} as const