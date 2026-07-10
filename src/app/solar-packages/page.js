import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Solar Packages — CrestWave Energy",
  description: "Complete solar packages with panels, inverter, and installation included.",
};

export default function SolarPackagesPage() {
  return (
    <>
      <PageHero tag="Solar Packages" title="Complete Solar Packages" description="All-in-one solar solutions with premium panels, inverter, and professional installation." />
      <CTASection />
    </>
  );
}
