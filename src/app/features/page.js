import FeatureGrid from "@/components/FeatureGrid";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Features — CrestWave Energy Solar & Energy Solutions",
  description:
    "Explore CrestWave Energy's energy-efficient solutions: solar panels, battery storage, air conditioning, and hot water systems for Victorian homes.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        tag="Features"
        title="Energy-Efficient Solutions for Every Home"
        description="From solar panels to smart air conditioning — everything you need for a sustainable, comfortable home."
      />
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeatureGrid />
        </div>
      </section>
      <CTASection />
    </>
  );
}
