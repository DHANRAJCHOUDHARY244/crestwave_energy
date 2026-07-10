import Products from "@/components/Products";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Our Product — CrestWave Energy Solar & Energy",
  description: "Premium solar panels, battery storage, air conditioning, and hot water systems.",
};

export default function OurProductPage() {
  return (
    <>
      <PageHero tag="Our Product" title="Premium Energy Products" description="Top-tier solar and energy-efficient solutions from leading manufacturers." />
      <Products />
      <CTASection />
    </>
  );
}
