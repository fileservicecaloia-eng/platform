import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { PricingSection } from '@/components/pricing-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
