# Essência — Landing page institucional

Landing boutique em React para **Essência Gestão de Pessoas**, alinhada à identidade azul-marinho e dourado.

## Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS 4** (design tokens da marca)
- **Framer Motion** (animações discretas no scroll)
- **Lucide React** (ícones)

## Desenvolvimento

```bash
npm install
npm run dev
```

## Personalização rápida

| Arquivo | O que ajustar |
|--------|----------------|
| `src/lib/constants.ts` | WhatsApp, e-mail, Instagram, LinkedIn |
| `src/data/content.ts` | Textos e serviços |
| `public/images/logo-*.png` | Logo oficial (fonte: `logo-source.png`) |
| `public/images/hero.jpg` | Foto principal do hero (substituir por foto real) |
| `public/images/about.jpg` | Foto das responsáveis |

## Build

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  components/   # layout, sections, ui
  data/         # conteúdo editorial
  hooks/        # scroll do header, reduced motion
  lib/          # cn, constantes de contato
```

Textos institucionais devem ser validados com as responsáveis antes de publicar.