import PricingCards from "@/components/PricingCards";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Pricing — CrestWave Energy Solar Packages",
  description:
    "Affordable solar packages for Victorian homes. Starting from $4,990 with STC rebates applied. Get your free quote today.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        tag="Pricing"
        title="Simple, Transparent Pricing"
        description="All prices include STC rebates and standard installation. No hidden fees, no surprises."
      />
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCards />
        </div>
      </section>
      <FAQ />
      <CTASection />
    </>
  );
}
