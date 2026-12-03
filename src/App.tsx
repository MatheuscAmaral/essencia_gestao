import { Header } from './components/layout/Header'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HeroSection } from './components/sections/HeroSection'
import { SolutionsSection } from './components/sections/SolutionsSection'
import { WhatsAppFloat } from './components/ui/WhatsAppFloat'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SolutionsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <WhatsAppFloat />
    </>
  )
}