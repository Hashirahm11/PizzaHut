import { MEDIA } from './siteConfig';

export type PizzaStyle =
  | 'Neapolitan'
  | 'New York'
  | 'Detroit'
  | 'Sicilian'
  | 'Roman'
  | 'Classic Italian';

export const PIZZA_STYLES: PizzaStyle[] = [
  'Neapolitan',
  'New York',
  'Detroit',
  'Sicilian',
  'Roman',
  'Classic Italian',
];

export interface PizzaStyleOverview {
  style: PizzaStyle;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const PIZZA_STYLE_OVERVIEWS: PizzaStyleOverview[] = [
  {
    style: 'Neapolitan',
    subtitle: 'Soft, airy, blistered',
    description: 'Hand-stretched rounds with a pillowy cornicione, vibrant crushed tomatoes, and delicate melted mozzarella.',
    image: MEDIA.margherita,
    imageAlt: 'Neapolitan Margherita pizza with charred cornicione and fresh basil',
    imagePosition: 'object-center',
  },
  {
    style: 'New York',
    subtitle: 'Thin, foldable, balanced',
    description: 'Wide crisp slices designed to fold cleanly, balancing bright seasoned sauce and aged mozzarella.',
    image: MEDIA.heroOven,
    imageAlt: 'Freshly baked thin pizza resting on a wooden peel beside the oven',
    imagePosition: 'object-bottom',
  },
  {
    style: 'Detroit',
    subtitle: 'Deep pan, frico edges',
    description: 'Airy rectangular focaccia-like dough bordered by golden caramelized cheese edges and bold tomato ribbons.',
    image: MEDIA.detroitPepperoni,
    imageAlt: 'Rectangular Detroit-style pizza with caramelized cheese crust and pepperoni cups',
    imagePosition: 'object-center',
  },
  {
    style: 'Sicilian',
    subtitle: 'Thick, tender, golden',
    description: 'Olive-oil brushed square pans baked until crisp underneath and cloud-soft inside, layered with robust sauces.',
    image: MEDIA.detroitPepperoni,
    imageAlt: 'Square pan-baked Sicilian style crust slice detail',
    imagePosition: 'object-left-bottom',
  },
  {
    style: 'Roman',
    subtitle: 'Crackly, ultra-thin',
    description: 'Delicately rolled rounds delivering a light, audible snap and refined seasonal toppings from edge to edge.',
    image: MEDIA.chefDough,
    imageAlt: 'Artisan chef stretching fermented pizza dough thinly over marble',
    imagePosition: 'object-center',
  },
  {
    style: 'Classic Italian',
    subtitle: 'Timeless trattoria comfort',
    description: 'Crowd-pleasing regional pairings highlighting wild mushrooms, aged cheeses, and cured Italian salumi.',
    image: MEDIA.italianTable,
    imageAlt: 'Classic Italian dining spread with fresh herbs and olive oil',
    imagePosition: 'object-left',
  },
];

export interface PizzaDetail {
  slug: string;
  menuItemId: string;
  name: string;
  style: PizzaStyle;
  price: number;
  vegetarian: boolean;
  shortDescription: string;
  description: string;
  ingredients: string[];
  doughNotes: string;
  servingStyle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const PIZZAS: PizzaDetail[] = [
  {
    slug: 'margherita-verace',
    menuItemId: 'nap-margherita',
    name: 'Margherita Verace',
    style: 'Neapolitan',
    price: 21,
    vegetarian: true,
    shortDescription: 'Crushed plum tomatoes, fresh fior di latte, torn basil, and olive oil.',
    description: 'Our purest expression of Naples. Naturally leavened dough rises into a light, speckled border while crushed plum tomatoes and creamy fior di latte melt together in harmony.',
    ingredients: ['Naturally leavened wheat dough', 'Crushed plum tomatoes', 'Fresh fior di latte', 'Sweet Genovese basil', 'Extra virgin olive oil', 'Sea salt'],
    doughNotes: 'Cold-fermented for tender structure and gentle leopard spotting.',
    servingStyle: 'Best enjoyed whole at the table with a knife and fork or gently folded.',
    image: MEDIA.margherita,
    imageAlt: 'Margherita Verace Neapolitan pizza with fresh basil on travertine',
  },
  {
    slug: 'diavola-del-forno',
    menuItemId: 'nap-diavola',
    name: 'Diavola del Forno',
    style: 'Neapolitan',
    price: 24,
    vegetarian: false,
    shortDescription: 'Spicy Calabrian soppressata, smoked provola, chili flakes, and basil.',
    description: 'A lively contrast of rich smoke and bright Calabrian heat. Crisp edges of cured soppressata pool fragrant spice over melted provola and crushed red tomatoes.',
    ingredients: ['Neapolitan dough', 'Crushed tomatoes', 'Calabrian soppressata', 'Smoked provola', 'Crushed chili flakes', 'Fresh basil'],
    doughNotes: 'Hand-pressed to preserve generous air pockets along the rim.',
    servingStyle: 'Pair with a crisp bitter citrus soda or light Italian red.',
    image: MEDIA.heroOven,
    imageAlt: 'Diavola Neapolitan pizza resting on a wooden peel before the glowing oven',
  },
  {
    slug: 'red-crown-detroit',
    menuItemId: 'det-pepperoni',
    name: 'Red Crown Detroit',
    style: 'Detroit',
    price: 27,
    vegetarian: false,
    shortDescription: 'Caramelized frico cheese crown, cupped pepperoni, and twin sauce ribbons.',
    description: 'Baked in seasoned steel pans for an unmistakable toasted cheese border. Inside, an open airy crumb supports crispy pepperoni cups and bright spooned tomato sauce.',
    ingredients: ['High-hydration pan dough', 'Whole-milk mozzarella & brick-style blend', 'Natural-casing pepperoni', 'Crushed tomato ribbons', 'Fresh oregano', 'Grated pecorino'],
    doughNotes: 'Double-proofed in olive oil-coated steel pans for a golden underside.',
    servingStyle: 'Cut into four or six generous corner-forward squares for sharing.',
    image: MEDIA.detroitPepperoni,
    imageAlt: 'Red Crown Detroit rectangular pizza with crispy pepperoni cups',
  },
  {
    slug: 'motor-city-funghi',
    menuItemId: 'det-mushroom',
    name: 'Motor City Funghi',
    style: 'Detroit',
    price: 26,
    vegetarian: true,
    shortDescription: 'Roasted cremini mushrooms, sweet shallots, thyme, and garlic-tomato stripes.',
    description: 'Earthy mushrooms roasted with fresh thyme tuck into bubbling melted cheese and crisp lacy edges, finished with warm aromatic tomato stripes.',
    ingredients: ['High-hydration pan dough', 'Roasted cremini mushrooms', 'Caramelized shallots', 'Fresh thyme', 'Mozzarella & aged white cheddar blend', 'Garlic-tomato sauce'],
    doughNotes: 'Crisp bottom crust contrasting with a pillowy, fragrant interior.',
    servingStyle: 'Ideal shared centerpiece paired with a bright bitter greens salad.',
    image: MEDIA.detroitPepperoni,
    imageAlt: 'Motor City Funghi Detroit style pan crust close-up',
    imagePosition: 'object-left-top',
  },
  {
    slug: 'cup-and-char-pepperoni',
    menuItemId: 'ny-pepperoni',
    name: 'Cup & Char Pepperoni',
    style: 'New York',
    price: 25,
    vegetarian: false,
    shortDescription: 'Large foldable slice base, aged mozzarella, cupped pepperoni, and oregano.',
    description: 'Inspired by classic neighborhood slice shops and elevated with stone-milled flour and slow fermentation. Every slice folds cleanly from tip to crust.',
    ingredients: ['Classic high-protein dough', 'Seasoned tomato sauce', 'Low-moisture aged mozzarella', 'Cupped pepperoni', 'Dried mountain oregano', 'Pecorino Romano'],
    doughNotes: 'Thin, sturdy base with a subtle chew and lightly blistered underside.',
    servingStyle: 'Served whole or sliced wide for classic fold-and-eat enjoyment.',
    image: MEDIA.heroOven,
    imageAlt: 'Cup and char pepperoni style thin pizza emerging from the oven',
    imagePosition: 'object-center',
  },
  {
    slug: 'classic-borough-cheese',
    menuItemId: 'ny-cheese',
    name: 'Classic Borough Cheese',
    style: 'New York',
    price: 22,
    vegetarian: true,
    shortDescription: 'Crisp thin crust, bright crushed tomato sauce, and aged mozzarella blend.',
    description: 'Simplicity executed with patience. Bright uncooked tomato sauce meets a carefully balanced melt of aged mozzarella and sharp pecorino.',
    ingredients: ['Long-fermented thin dough', 'Crushed tomato sauce', 'Aged mozzarella blend', 'Grated Pecorino Romano', 'Extra virgin olive oil'],
    doughNotes: 'Crisp fold with delicate golden micro-blisters beneath.',
    servingStyle: 'Classic table staple meant for sharing effortlessly.',
    image: MEDIA.margherita,
    imageAlt: 'Classic thin cheese pizza with golden blistered crust',
    imagePosition: 'object-top',
  },
  {
    slug: 'sfincione-della-nonna',
    menuItemId: 'sic-nonna',
    name: 'Sfincione della Nonna',
    style: 'Sicilian',
    price: 25,
    vegetarian: true,
    shortDescription: 'Olive-oil square pie with braised onion tomato sauce and toasted breadcrumbs.',
    description: 'A heartfelt nod to Palermo street bakeries. Soft, golden dough cradles sweet onions slowly simmered in tomatoes, topped with savory herbs and crunchy toasted crumbs.',
    ingredients: ['Olive oil focaccia dough', 'Slow-braised sweet onions', 'Rich tomato sauce', 'Aged caciocavallo cheese', 'Toasted sourdough breadcrumbs', 'Wild oregano'],
    doughNotes: 'Generously oiled pan base producing a delicate golden crunch.',
    servingStyle: 'Served warm in hearty squares alongside marinated olives.',
    image: MEDIA.italianTable,
    imageAlt: 'Sicilian pizza table accompaniment with olive oil and rustic bread',
    imagePosition: 'object-right',
  },
  {
    slug: 'palermo-sausage-square',
    menuItemId: 'sic-sausage',
    name: 'Palermo Sausage Square',
    style: 'Sicilian',
    price: 27,
    vegetarian: false,
    shortDescription: 'Thick crisp square with fennel sausage, roasted bell peppers, and provolone.',
    description: 'Robust, comforting, and generously layered. Savory crumbled fennel sausage pairs with sweet roasted peppers and melted aged provolone on a tall airy square.',
    ingredients: ['Thick olive-oil dough', 'Sweet fennel sausage', 'Roasted sweet peppers', 'Aged provolone', 'Crushed tomatoes', 'Fresh basil'],
    doughNotes: 'Light open crumb that stays crisp along the bottom edge.',
    servingStyle: 'Designed for group dining and convivial family-style evenings.',
    image: MEDIA.detroitPepperoni,
    imageAlt: 'Hearty square pan pizza served on dark charcoal slate',
    imagePosition: 'object-right-bottom',
  },
  {
    slug: 'patata-e-rosmarino',
    menuItemId: 'rom-patata',
    name: 'Patata e Rosmarino',
    style: 'Roman',
    price: 22,
    vegetarian: true,
    shortDescription: 'Paper-thin crisp crust with shaved gold potatoes, rosemary, and pecorino.',
    description: 'Delicate ribbons of Yukon gold potato roast gently over an ultra-thin Roman crust, scented with crisp rosemary needles, flaky sea salt, and grated pecorino.',
    ingredients: ['Thin-rolled Roman dough', 'Shaved Yukon gold potatoes', 'Fresh rosemary', 'Aged Pecorino Romano', 'Extra virgin olive oil', 'Sea salt flakes'],
    doughNotes: 'Pin-rolled lightly for a delicate, crisp edge-to-edge bite.',
    servingStyle: 'Serve straight from the board as a refined appetizer or main.',
    image: MEDIA.chefDough,
    imageAlt: 'Hand-rolled Roman dough being prepared over marble bench',
    imagePosition: 'object-bottom',
  },
  {
    slug: 'cacio-e-pepe-bianca',
    menuItemId: 'rom-cacio',
    name: 'Cacio e Pepe Bianca',
    style: 'Roman',
    price: 23,
    vegetarian: true,
    shortDescription: 'Pecorino Romano crema, fresh mozzarella, and freshly cracked black pepper.',
    description: 'Translating Rome’s beloved pasta classic onto a crackly white pie. Sharp, nutty pecorino balances blooming toasted black pepper and silky mozzarella.',
    ingredients: ['Thin-rolled Roman dough', 'Pecorino Romano crema', 'Fior di latte', 'Toasted Sarawak black pepper', 'Extra virgin olive oil'],
    doughNotes: 'Lean, crisp texture that lets cheese and pepper shine.',
    servingStyle: 'Lovely beside bitter radicchio and lemon vinaigrette.',
    image: MEDIA.margherita,
    imageAlt: 'Crisp artisan pizza plated in soft natural light',
    imagePosition: 'object-bottom',
  },
  {
    slug: 'bosco-e-tartufo',
    menuItemId: 'cls-funghi',
    name: 'Bosco e Tartufo',
    style: 'Classic Italian',
    price: 25,
    vegetarian: true,
    shortDescription: 'Wild roasted mushrooms, garlic thyme crema, aged fontina, and truffle oil.',
    description: 'An aromatic forest-inspired pie showcasing roasted seasonal mushrooms over velvety garlic-thyme crema and melted fontina.',
    ingredients: ['Traditional Italian crust', 'Roasted wild mushrooms', 'Garlic thyme crema', 'Fior di latte', 'Aged fontina', 'Black truffle oil'],
    doughNotes: 'Balanced chew holding rich savory toppings cleanly.',
    servingStyle: 'Serve warm with shaved Parmigiano at the table.',
    image: MEDIA.italianTable,
    imageAlt: 'Italian table setting with rustic earthy ceramic plates and herbs',
    imagePosition: 'object-left-top',
  },
  {
    slug: 'prosciutto-e-rucola',
    menuItemId: 'cls-prosciutto',
    name: 'Prosciutto e Rucola',
    style: 'Classic Italian',
    price: 26,
    vegetarian: false,
    shortDescription: 'Aged prosciutto ribbons, wild arugula, and shaved Parmigiano over classic red.',
    description: 'Classic warmth meets garden freshness. Baked tomato and mozzarella are topped out of the oven with silky prosciutto, peppery greens, and Parmigiano curls.',
    ingredients: ['Traditional Italian crust', 'Crushed plum tomatoes', 'Mozzarella', 'Aged prosciutto', 'Wild arugula', 'Shaved Parmigiano-Reggiano'],
    doughNotes: 'Lightly blistered perimeter balancing cool fresh finishes.',
    servingStyle: 'An effortless favorite for lunch or leisurely evening dining.',
    image: MEDIA.diningRoom,
    imageAlt: 'Forno Rosso dining room illuminated warmly for evening dinner service',
    imagePosition: 'object-right',
  },
];
