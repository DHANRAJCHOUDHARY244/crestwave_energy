import SolarPackages from "@/components/SolarPackages";
import SavingsCalculator from "@/components/SavingsCalculator";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Services — CrestWave Energy Solar Solutions",
  description: "Solar installation, battery storage, air conditioning, and hot water services across Victoria.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero tag="Services" title="Complete Energy Services" description="From consultation to installation to ongoing support — we handle everything." />
      <SolarPackages />
      <SavingsCalculator />
      <CTASection />
    </>
  );
}
