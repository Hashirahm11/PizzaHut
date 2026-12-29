import { MEDIA } from './siteConfig';

export type GalleryCategory =
  | 'Signature Pizzas'
  | 'Kitchen'
  | 'Chefs'
  | 'Restaurant Interior'
  | 'Ingredients'
  | 'Events';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Signature Pizzas',
  'Kitchen',
  'Chefs',
  'Restaurant Interior',
  'Ingredients',
  'Events',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  alt: string;
  aspect: 'landscape' | 'portrait' | 'square';
  position?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'First Pull From the Hearth',
    category: 'Signature Pizzas',
    caption: 'A freshly baked Neapolitan round resting on seasoned wood beside the evening fire.',
    image: MEDIA.heroOven,
    alt: 'Neapolitan pizza on a wooden peel in front of a glowing brick oven',
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Margherita in Morning Light',
    category: 'Signature Pizzas',
    caption: 'Bright crushed tomatoes, fior di latte, and fresh basil plated over honed travertine.',
    image: MEDIA.margherita,
    alt: 'Artisan Margherita pizza plated beside a sunlit window',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'The Evening Dining Room',
    category: 'Restaurant Interior',
    caption: 'Burgundy velvet banquettes, limewash walls, and an open hearth built for unhurried nights.',
    image: MEDIA.diningRoom,
    alt: 'Forno Rosso dining room interior at dusk with brass pendant lamps',
    aspect: 'landscape',
  },
  {
    id: 'gal-4',
    title: 'Hands on the Bench',
    category: 'Chefs',
    caption: 'Slow-fermented dough shaped gently by hand on cool flour-dusted marble.',
    image: MEDIA.chefDough,
    alt: 'Pizza chef stretching fermented dough over a flour-dusted marble counter',
    aspect: 'portrait',
  },
  {
    id: 'gal-5',
    title: 'Crisp Corner Edges',
    category: 'Signature Pizzas',
    caption: 'Detroit-style pan crust crowned with caramelized cheese and natural-casing pepperoni.',
    image: MEDIA.detroitPepperoni,
    alt: 'Rectangular Detroit-style pizza with caramelized cheese edges and pepperoni cups',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Fresh Market Ingredients',
    category: 'Ingredients',
    caption: 'Vine-ripened plum tomatoes, fragrant basil, fresh mozzarella, fine flour, and first-press olive oil.',
    image: MEDIA.ingredientsFresh,
    alt: 'Overhead flatlay of fresh tomatoes, basil, buffalo mozzarella, flour, and olive oil',
    aspect: 'landscape',
  },
  {
    id: 'gal-7',
    title: 'Double Beef & Crispy Chicken',
    category: 'Kitchen',
    caption: 'Griddled beef and buttermilk crispy chicken burgers on toasted brioche buns.',
    image: MEDIA.burgers,
    alt: 'Double beef cheeseburger and crispy fried chicken burger on dark slate',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    title: 'Truffle Cream Fettuccine',
    category: 'Ingredients',
    caption: 'Velvety Parmigiano cream ribbon pasta finished with freshly cracked black pepper and thyme.',
    image: MEDIA.creamyPasta,
    alt: 'Creamy Italian fettuccine twirled on ceramic plate with shaved parmesan',
    aspect: 'square',
  },
  {
    id: 'gal-9',
    title: 'Bruschetta & Warm Starters',
    category: 'Events',
    caption: 'Tomato basil bruschetta, herb garlic bread, and crispy mozzarella sticks for sharing.',
    image: MEDIA.startersPlatter,
    alt: 'Italian starter spread with bruschetta, garlic bread, and mozzarella sticks',
    aspect: 'landscape',
  },
  {
    id: 'gal-10',
    title: 'Baked Cheesecake & Chocolate Cake',
    category: 'Events',
    caption: 'Velvety berry cheesecake and dark chocolate ganache cake plated for lingering evenings.',
    image: MEDIA.dessertsDuo,
    alt: 'Baked berry cheesecake and rich dark chocolate cake on ceramic plates',
    aspect: 'square',
  },
  {
    id: 'gal-11',
    title: 'Lemonade & Chocolate Shake',
    category: 'Kitchen',
    caption: 'Freshly pressed Sicilian lemonade beside a thick gelato-spun dark chocolate milkshake.',
    image: MEDIA.coldDrinks,
    alt: 'Sparkling rosemary lemonade beside dark chocolate milkshake on marble bar',
    aspect: 'portrait',
  },
  {
    id: 'gal-12',
    title: 'Burrata & Seasonal Table',
    category: 'Ingredients',
    caption: 'Heirloom cherry tomatoes, fresh basil oil, handmade pasta, and cocoa-dusted tiramisu.',
    image: MEDIA.italianTable,
    alt: 'Overhead Italian dinner spread featuring burrata, handmade pasta, and tiramisu',
    aspect: 'landscape',
  },
  {
    id: 'gal-13',
    title: 'Beside the Brick Arch',
    category: 'Kitchen',
    caption: 'Calm choreography inside the open kitchen as evening orders gather pace.',
    image: MEDIA.heroOven,
    alt: 'Open pizzeria kitchen with glowing brick oven and stacked firewood',
    aspect: 'square',
    position: 'object-left',
  },
  {
    id: 'gal-14',
    title: 'Intimate Group Evenings',
    category: 'Restaurant Interior',
    caption: 'Warm brass light and long travertine tables designed for family-style celebrations.',
    image: MEDIA.diningRoom,
    alt: 'Candlelit dining tables prepared for private gatherings in the main room',
    aspect: 'square',
    position: 'object-left',
  },
];
