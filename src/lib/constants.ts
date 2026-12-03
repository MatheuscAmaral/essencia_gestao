/** Número comercial: DDI + DDD + número, sem símbolos (ex.: 5548999999999). */
export const WHATSAPP_PHONE = '5548999999999'
export const WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da Essência e gostaria de conversar sobre consultoria em gestão de pessoas.'

export const EMAIL = 'essenciaselecao@gmail.com'
export const INSTAGRAM_URL = 'https://www.instagram.com/essenciagestaodepessoas/'
export const LINKEDIN_URL = 'https://www.linkedin.com/'

export const SECTION_IDS = {
  hero: 'apresentacao',
  solutions: 'solucoes',
  about: 'sobre',
  contact: 'contato',
} as const

export function whatsAppUrl(message = WHATSAPP_MESSAGE) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`
}