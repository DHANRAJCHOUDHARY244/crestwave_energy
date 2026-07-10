import ProductDetail from "@/components/ProductDetail";

export const metadata = {
  title: "Commercial Hot Water System — CrestWave Energy",
  description: "High-capacity commercial hot water solutions for businesses and large buildings.",
};

export default function Page() {
  return (
    <ProductDetail
      title="Commercial Hot Water System"
      description="Heavy-duty hot water solutions for businesses"
      cards={[
        {
          image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
          title: "Commercial Heat Pump",
          specs: "500L–1000L | COP 4.2 | Modular",
          description: "Designed for hotels, gyms, and apartment buildings. Stackable units scale with demand. Ultra-low running costs.",
          price: "From $12,990",
        },
        {
          image: "https://images.unsplash.com/photo-1548611635-b6e7827f5470?w=600&h=400&fit=crop",
          title: "Commercial Solar Thermal",
          specs: "1000L+ Storage | 10+ Collectors",
          description: "Large-scale solar thermal arrays for commercial kitchens, laundries, and industrial processes. ROI in under 3 years.",
          price: "From $18,990",
        },
      ]}
    />
  );
}
