import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "About Us — CrestWave Energy",
  description: "CrestWave Energy is the trading name of CRESTWAVE GROUP PTY LTD — Australia's trusted renewable energy solutions provider.",
};

const details = [
  { label: "Trading Name", value: "CrestWave Energy" },
  { label: "Legal Entity", value: "CRESTWAVE GROUP PTY LTD" },
  { label: "ABN", value: "16 697 313 054" },
  { label: "ACN", value: "697 313 054" },
  { label: "Registered", value: "Australian Securities & Investments Commission (ASIC)" },
  { label: "Office", value: "Level 1, 11-17 Swanson Court, Belconnen ACT 2617" },
  { label: "Email", value: "info@crestwaveenergy.com.au" },
  { label: "Phone", value: "+61 466 930 804" },
];

const values = [
  { icon: "🌱", title: "Sustainability First", description: "Every installation brings Australia closer to a zero-carbon future." },
  { icon: "🤝", title: "Customer Obsessed", description: "From first call to decades of aftercare — we treat every home like our own." },
  { icon: "🎯", title: "Quality Without Compromise", description: "Only Tier 1 panels, premium inverters, and industry-leading batteries." },
  { icon: "🚀", title: "Innovation Driven", description: "Continuous investment in training, tools, and smarter energy management." },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        tag="About Us"
        title="Who is CrestWave Energy?"
        description="CrestWave Energy is the trading name of CRESTWAVE GROUP PTY LTD, an Australian registered company specialising in renewable energy solutions."
      />
      <section className="py-20 bg-[#08121E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-[#B8C4D4] leading-relaxed mb-4">
                We believe everyone deserves access to clean, affordable energy. Our mission is to make solar simple, transparent, and rewarding.
              </p>
              <p className="text-[#B8C4D4] leading-relaxed">
                Solar Accreditation Australia (SAA) accredited installers, energy consultants, and sustainability advocates — with you every step of the way.
              </p>
            </div>
            <div className="rounded-2xl border border-[#2A3A4C] bg-[#101A28] p-8">
              <h3 className="text-lg font-semibold text-white mb-5">Company Details</h3>
              <div className="space-y-3">
                {details.map((d) => (
                  <div key={d.label} className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-[#2A3A4C] last:border-0">
                    <span className="text-sm text-[#7E8B99]">{d.label}</span>
                    <span className="text-sm font-medium text-white text-right">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="rounded-2xl border border-[#2A3A4C] bg-[#101A28]/80 p-6 hover:border-[#00C8F8]/30 transition-all duration-300"
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{v.title}</h3>
                <p className="text-sm text-[#7E8B99]">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
