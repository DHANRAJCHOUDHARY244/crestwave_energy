import ProductDetail from "@/components/ProductDetail";

export const metadata = {
  title: "Residential Hot Water System — CrestWave Energy",
  description: "Energy-efficient residential hot water heat pumps and solar hot water systems.",
};

export default function Page() {
  return (
    <ProductDetail
      title="Residential Hot Water System"
      description="Efficient hot water solutions for your home"
      cards={[
        {
          image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop",
          title: "Heat Pump Hot Water",
          specs: "300L | COP 4.5 | 75% Energy Savings",
          description: "Uses ambient air to heat water — 4x more efficient than traditional electric systems. Perfect for families of 4–6.",
          price: "From $3,990",
        },
        {
          image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop",
          title: "Solar Hot Water System",
          specs: "315L Tank | 2 Collectors | Gas Boosted",
          description: "Rooftop collectors harness free solar energy. Gas booster ensures hot water even on cloudy days.",
          price: "From $4,990",
        },
      ]}
    />
  );
}
