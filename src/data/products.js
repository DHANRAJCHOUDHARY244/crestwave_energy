export const productCategories = [
  { id: 'batteries', label: '🔋 Batteries' },
  { id: 'solar', label: '☀️ Solar & Inverters' },
  { id: 'aircon', label: '❄️ Aircon' },
  { id: 'hotwater', label: '💧 Hot Water' },
]

export const products = {
  batteries: [
    {
      name: 'Fox',
      specs: '5kWh–20kWh | 10 Year Warranty',
      description:
        'High-voltage battery storage with intelligent energy management and blackout protection.',
      video: '/animation_c1/Battery/fox battery_1.mp4',
    },
    {
      badge: 'Popular',
      icon: '⚡',
      name: 'Sofar',
      specs: '5kWh–15kWh | Modular Design',
      description:
        'Stackable lithium battery system with remote monitoring and seamless inverter integration.',
      video: '/animation_c1/Battery/SOFAR.mp4',
    },
    {
      name: 'Goodwe',
      specs: '5kWh–30kWh | IP65 Rated',
      description:
        'Weatherproof battery storage with smart load shifting and real-time energy analytics.',
      video: '/animation_c1/Battery/Goodwe.mp4',
    },
  ],
  solar: [
    {
      name: 'Residential',
      specs: '6.6kW–13.2kW | 25 Year Warranty',
      description:
        'Complete home solar systems with Tier 1 panels and smart WiFi inverters. Save up to $2,500/year.',
      video: '/animation_c1/Solar Inverters/solar Residential.mp4',
    },
    {
      name: 'Commercial',
      specs: '30kW–100kW | Custom Design',
      description:
        'Large-scale commercial solar with accelerated depreciation benefits and 3–5 year ROI.',
      video: '/animation_c1/Solar Inverters/solar commercial.mp4',
    },
  ],
  aircon: [
    {
      name: 'Multi Split System',
      specs: '5.0kW | 6 Star Energy Rating',
      description: 'Individual Control, Less Energy Waste',
      video: '/animation/Air Con/Multi system.mp4',
    },
    {
      name: 'Ducted System',
      specs: '14kW | 5 Star Rating',
      description: 'Ducked Air Conditioning for Every Room',
      video: '/animation_c1/Air Con/Ducted .mp4',
    },
    {
      name: 'VRF System',
      specs: '7.2kW | 6 Star Rating',
      description: 'Seamless Heating and Cooling',
      video: '/animation_c1/Air Con/vrf.mp4',
    },
  ],

  hotwater: [
    {
      name: 'Split System',
      specs: '5.0kW–8.0kW | 6 Star Rating',
      description:
        'Wall-mounted split system air conditioners with inverter technology and WiFi smart control.',
      video: '/animation_c1/Hot Water/Split System.mp4',
    },
    {
      name: 'Ecogenica',
      specs: '200L–300L | COP 5.0',
      description:
        'Premium heat pump hot water systems with ultra-high efficiency and whisper-quiet operation.',
      video: '/animation_c1/Hot Water/Ecogenica.mp4',
    },
    {
      name: 'Midea',
      specs: '170L–280L | Smart Control',
      description:
        'Smart heat pump hot water with app control, vacation mode, and rapid heat recovery.',
      video: '/animation_c1/Hot Water/Midea hot water_1.mp4',
    },
  ],
}
