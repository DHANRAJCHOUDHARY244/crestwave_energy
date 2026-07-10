import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "FAQ — CrestWave Energy Solar Victoria",
  description:
    "Frequently asked questions about solar panels, battery storage, rebates, installation, and feed-in tariffs in Victoria.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        tag="FAQ"
        title="Frequently Asked Questions"
        description="Everything you need to know about going solar with CrestWave Energy."
      />
      <FAQ />
      <CTASection />
    </>
  );
}
