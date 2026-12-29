import { MEDIA } from './siteConfig';

export interface CraftStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const CRAFT_STEPS: CraftStep[] = [
  {
    id: 'flour',
    number: '01',
    title: 'Selecting Quality Flour',
    subtitle: 'Foundation of texture and aroma',
    description:
      'Every style begins with thoughtfully selected wheat flours chosen for strength, extensibility, and natural grain sweetness—balancing delicate Neapolitan softness with crisp Roman and pan-baked structures.',
    detail: 'We blend finely milled and stone-ground flours according to each dough style’s hydration and resting rhythm.',
    image: MEDIA.ingredientsFresh,
    imageAlt: 'Finely milled wheat flour beside vine tomatoes, basil, mozzarella, and olive oil',
    imagePosition: 'object-right',
  },
  {
    id: 'mixing',
    number: '02',
    title: 'Preparing Pizza Dough',
    subtitle: 'Flour, water, salt, and patience',
    description:
      'Simple ingredients require quiet discipline. Cool water, balanced sea salt, and modest leavening are folded gently until the dough forms a smooth, elastic canvas without overheating or rushing the grain.',
    detail: 'Each batch is weighed, divided by style, and tucked away to rest before shaping.',
    image: MEDIA.chefDough,
    imageAlt: 'Italian chef working gently with freshly mixed pizza dough',
    imagePosition: 'object-center',
  },
  {
    id: 'fermentation',
    number: '03',
    title: 'Slow Fermentation',
    subtitle: 'Developing flavor and lightness',
    description:
      'Time does the work that shortcuts never can. Resting dough gradually relaxes gluten strands and unlocks complex, subtle aromas that bake up airy, tender, and deeply flavorful.',
    detail: 'Pans and dough trays are monitored daily for humidity, room warmth, and visual readiness.',
    image: MEDIA.italianTable,
    imageAlt: 'Artisan rustic bread and dough textures in warm sunlight',
    imagePosition: 'object-right-top',
  },
  {
    id: 'stretching',
    number: '04',
    title: 'Hand Stretching',
    subtitle: 'Preserving every pocket of air',
    description:
      'Rather than forcing dough flat with mechanical rollers, our pizzaioli press outward gently with their fingertips—guiding gases toward the rim so the crust blooms organically during baking.',
    detail: 'Each style receives its own shaping touch, from broad foldable rounds to olive-oil brushed square pans.',
    image: MEDIA.chefDough,
    imageAlt: 'Hands dusted in flour stretching pizza dough gently',
    imagePosition: 'object-top',
  },
  {
    id: 'ingredients',
    number: '05',
    title: 'Fresh Ingredients',
    subtitle: 'Restraint over excess',
    description:
      'We let seasonal produce speak clearly: crushed plum tomatoes seasoned simply, fresh dairy torn by hand, fragrant sweet basil, cured Italian meats, and first-press extra virgin olive oil.',
    detail: 'Delicate finishes—arugula, prosciutto, stracciatella, and fresh herbs—arrive after the bake to stay vibrant.',
    image: MEDIA.ingredientsFresh,
    imageAlt: 'Fresh vine tomatoes, basil bunches, mozzarella balls, and olive oil',
    imagePosition: 'object-left',
  },
  {
    id: 'baking',
    number: '06',
    title: 'Baking in Traditional Ovens',
    subtitle: 'Live flame and steady stone',
    description:
      'Guided by sight, aroma, and instinct, every pizza is turned attentively on glowing masonry decks and seasoned steel pans so base, rim, and toppings meet in a single crisp, bubbling moment.',
    detail: 'Because every batch of dough breathes differently, bake timing follows the crust’s color rather than a rigid clock.',
    image: MEDIA.heroOven,
    imageAlt: 'Blistered pizza on wooden peel in front of glowing brick oven',
    imagePosition: 'object-center',
  },
  {
    id: 'presentation',
    number: '07',
    title: 'Final Presentation',
    subtitle: 'From hearth directly to table',
    description:
      'The last gesture matters most: a torn leaf of basil, a ribbon of peppery olive oil, or a grating of aged pecorino applied seconds before the plate reaches your table.',
    detail: 'Warm ceramics and thoughtful pacing ensure every slice arrives vibrant, aromatic, and ready to share.',
    image: MEDIA.margherita,
    imageAlt: 'Finished Margherita pizza plated on warm stoneware ceramic',
    imagePosition: 'object-center',
  },
];
