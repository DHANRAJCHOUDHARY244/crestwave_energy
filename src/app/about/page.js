import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata = {
  title: "About — Aussieenergreen Solar Victoria",
  description:
    "Aussieenergreen is Victoria's trusted solar and energy solutions provider. CEC approved installers with 25-year warranties.",
};

const values = [
  {
    icon: "🌱",
    title: "Sustainability First",
    description:
      "Every installation we complete brings Victoria closer to a zero-carbon future. We're not just selling solar — we're building a movement.",
  },
  {
    icon: "🤝",
    title: "Customer Obsessed",
    description:
      "From your first phone call to decades of aftercare, we treat every home like our own. Over 3,200 happy customers can't be wrong.",
  },
  {
    icon: "🎯",
    title: " Quality Without Compromise",
    description:
      "We only install Tier 1 panels, premium inverters, and industry-leading batteries. If it's not the best, we don't sell it.",
  },
  {
    icon: "🚀",
    title: "Innovation Driven",
    description:
      "We continuously invest in training, tools, and technology to deliver faster installations and smarter energy management.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About Us"
        title="Victoria's Trusted Solar Partner"
        description="Since 2015, Aussieenergreen has helped thousands of Victorian households and businesses switch to clean, affordable energy."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-6">
                Our Mission
              </h2>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                At Aussieenergreen, we believe everyone deserves access to clean,
                affordable energy. Our mission is to make the transition to
                solar simple, transparent, and rewarding for every Victorian
                household.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                We are a team of CEC-accredited installers, energy consultants,
                and sustainability advocates. From your initial consultation
                through to installation and ongoing support, we&apos;re with you
                every step of the way.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-50/50 to-green-900/20 border border-green-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">⚡</div>
                <div className="text-sm text-gray-500">
                  Powering Victoria since 2015
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight text-center mb-12">
            Our Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedCard key={v.title} delay={i * 0.08} className="p-6">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {v.description}
                </p>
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
