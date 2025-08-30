export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/features' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Resources', path: '/resources' },
];

export const PRICING_PLANS = [
  {
    name: 'Single Render',
    price: 199,
    priceUnit: 'per render',
    description: 'Perfect for a single shot or testing our quality.',
    features: ['1 High-Resolution Render (4K)', '2 Revision Rounds', 'Standard Turnaround (2-3 days)', 'Commercial License'],
    popular: false,
  },
  {
    name: 'Project Pack',
    price: 899,
    priceUnit: 'per 5 renders',
    description: 'Best value for visualizing a full project.',
    features: ['5 High-Resolution Renders (4K)', '3 Revision Rounds per Render', 'Priority Turnaround (1-2 days)', 'Commercial License', 'Dedicated Project Contact'],
    popular: true,
  },
  {
    name: 'Custom Retainer',
    price: null,
    priceUnit: 'Contact Us',
    description: 'For ongoing needs and large-scale projects.',
    features: ['Everything in Project Pack', 'Volume Discounts', 'Dedicated Account Manager', 'Custom Workflows', 'Top Priority Queue'],
    popular: false,
  },
];
