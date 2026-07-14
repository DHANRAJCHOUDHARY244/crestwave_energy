import ProductDetail from '@/components/ProductDetail'

export const metadata = {
  title: 'Residential Solar Battery — CrestWave Energy',
  description:
    'Store excess solar energy with residential battery storage solutions.',
}

export default function Page() {
  return (
    <ProductDetail
      title="Residential Solar Battery"
      description="Store energy for nighttime and blackout protection"
      cards={[
        {
          image:
            'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop',
          title: '10kWh Home Battery',
          specs: '10kWh | 90% DoD | 5 Year Warranty',
          description:
            'Store excess solar for nighttime use. Full blackout protection keeps essentials running during grid outages.',
          price: 'From $8,990',
        },
        {
          image:
            'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop',
          title: '15kWh Expansion Pack',
          specs: '15kWh | Modular | Stackable',
          description:
            'Add capacity as your needs grow. Stack up to 4 units for 60kWh total storage. Perfect for larger homes and EVs.',
          price: 'From $12,490',
        },
      ]}
    />
  )
}
