import Hero from '@/components/Hero'
import SolarPackages from '@/components/SolarPackages'
import { WhyChooseUs } from '@/components/FeatureGrid'
import Stats from '@/components/Stats'
import Products from '@/components/Products'
import SavingsCalculator from '@/components/SavingsCalculator'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import WelcomeModal from '@/components/WelcomeModal'
import CharAnimated from '@/components/CharAnimated'
import BrandPartners from '@/components/BrandPartners'
import WildlifeSupportSection from '@/components/WildlifeSupportSection'
import LifestyleStepsSection from '@/components/LifestyleStepsSection'

export default function Home() {
  return (
    <>
      {/* <WelcomeModal /> */}
      <Hero />
      <Products />
      <WhyChooseUs />
      <SolarPackages />
      <Stats />
      <SavingsCalculator />
      <WildlifeSupportSection />
      <BrandPartners />
      <LifestyleStepsSection />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  )
}
