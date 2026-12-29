export const MEDIA = {
  heroOven: '/src/assets/images/hero_woodfire_oven_1798521120061.jpg',
  margherita: '/src/assets/images/pizza_margherita_artisan_1798521118841.jpg',
  detroitPepperoni: '/src/assets/images/pizza_pepperoni_crispy_1798521120374.jpg',
  chefDough: '/src/assets/images/chef_stretching_dough_1798521119980.jpg',
  diningRoom: '/src/assets/images/restaurant_interior_dining_1798521121516.jpg',
  italianTable: '/src/assets/images/italian_table_antipasti_1798521121009.jpg',
  burgers: '/src/assets/images/burgers_beef_chicken_1798523307169.jpg',
  creamyPasta: '/src/assets/images/pasta_creamy_truffle_1798523307935.jpg',
  startersPlatter: '/src/assets/images/starters_bruschetta_garlic_1798523308223.jpg',
  dessertsDuo: '/src/assets/images/desserts_cheesecake_chocolate_1798523309161.jpg',
  coldDrinks: '/src/assets/images/drinks_lemonade_milkshake_1798523309360.jpg',
  ingredientsFresh: '/src/assets/images/ingredients_fresh_flatlay_1798523308895.jpg',
} as const;

/**
 * Centralized restaurant configuration.
 * Replace placeholder values below with verified business details before production launch.
 */
export const SITE = {
  name: 'FORNO ROSSO',
  tagline: 'The Art of Authentic Pizza.',
  websiteUrl: '',
  announcement: 'Seasonal Autumn Menu Now Available · Walk-ins Welcome Alongside Reservations',
  locationShort: 'Street Address Placeholder, City District',
  addressLines: [
    'Street Address Placeholder',
    'City, State / Postal Code Placeholder',
  ],
  phone: '(000) 000-0000',
  email: 'hello@fornorosso-demo.example',
  hours: [
    { days: 'Tuesday – Thursday', time: '11:30 AM – 10:00 PM' },
    { days: 'Friday – Saturday', time: '11:30 AM – 11:00 PM' },
    { days: 'Sunday', time: '12:00 PM – 9:30 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
  hoursShort: 'Tue–Sun · Open from 11:30 AM',
  allergenNotice:
    'Allergen placeholder: Menu tags are indicative only. Please confirm wheat, dairy, nut, egg, or cross-contact details directly with restaurant staff before ordering.',
  demoNotice:
    'Frontend preview: Reservations, enquiries, and online ordering simulate submissions locally with no real bookings or charges.',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', placeholder: true },
    { label: 'Facebook', href: 'https://facebook.com', placeholder: true },
    { label: 'X', href: 'https://x.com', placeholder: true },
  ],
} as const;

/**
 * Integration endpoints ready to wire to real backend services.
 */
export const INTEGRATION_ENDPOINTS = {
  reservations: null as string | null,
  cateringEnquiries: null as string | null,
  contactMessages: null as string | null,
  newsletterSignup: null as string | null,
  onlineOrders: null as string | null,
  mapsEmbedUrl: null as string | null,
  analyticsId: null as string | null,
} as const;
