import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "About Us — Aussieenergreen Solar Victoria",
  description: "Victoria's trusted solar and energy solutions provider since 2015.",
};

const values = [
  { icon: "🌱", title: "Sustainability First", description: "Every installation brings Victoria closer to a zero-carbon future." },
  { icon: "🤝", title: "Customer Obsessed", description: "From first call to decades of aftercare — over 3,200 happy customers." },
  { icon: "🎯", title: "Quality Without Compromise", description: "Only Tier 1 panels, premium inverters, and industry-leading batteries." },
  { icon: "🚀", title: "Innovation Driven", description: "Continuous investment in training, tools, and smarter energy management." },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero tag="About Us" title="Victoria's Trusted Solar Partner" description="Since 2015, helping thousands of households switch to clean, affordable energy." />
      <section className="py-20 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-4">We believe everyone deserves access to clean, affordable energy. Our mission is to make solar simple, transparent, and rewarding.</p>
              <p className="text-gray-600 leading-relaxed">CEC-accredited installers, energy consultants, and sustainability advocates — with you every step of the way.</p>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-100 to-green-200 border border-green-300 flex items-center justify-center">
              <div className="text-center"><div className="text-6xl mb-4">⚡</div><div className="text-sm text-green-700">Powering Victoria since 2015</div></div>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedCard key={v.title} delay={i * 0.08} className="p-6 bg-white">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      <Stats />
      <CTASection />
    </>
  );
}
