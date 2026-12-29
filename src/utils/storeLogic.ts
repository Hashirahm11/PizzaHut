import type { MenuCategory, MenuItem } from '../data/menuData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  image?: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  estimatedTax: number;
  total: number;
}

export const DEMO_TAX_RATE = 0.08;

export function addItemToCart(
  cart: CartItem[],
  item: { id: string; name: string; price: number; category: string; image?: string },
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existing = cart.find((entry) => entry.id === item.id);
  if (existing) {
    return cart.map((entry) =>
      entry.id === item.id ? { ...entry, quantity: entry.quantity + safeQty } : entry
    );
  }
  return [...cart, { ...item, quantity: safeQty }];
}

export function updateCartItemQty(cart: CartItem[], id: string, quantity: number): CartItem[] {
  const nextQty = Math.floor(quantity);
  if (nextQty <= 0) {
    return cart.filter((entry) => entry.id !== id);
  }
  return cart.map((entry) => (entry.id === id ? { ...entry, quantity: nextQty } : entry));
}

export function removeCartItem(cart: CartItem[], id: string): CartItem[] {
  return cart.filter((entry) => entry.id !== id);
}

export function calculateCartTotals(cart: CartItem[], taxRate = DEMO_TAX_RATE): CartTotals {
  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const rawSubtotal = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const subtotal = Math.round(rawSubtotal * 100) / 100;
  const estimatedTax = Math.round(subtotal * taxRate * 100) / 100;
  const total = Math.round((subtotal + estimatedTax) * 100) / 100;
  return { itemCount, subtotal, estimatedTax, total };
}

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function filterMenuItems(
  items: MenuItem[],
  options: {
    category?: MenuCategory | 'All';
    query?: string;
    vegetarianOnly?: boolean;
  }
): MenuItem[] {
  const category = options.category ?? 'All';
  const query = (options.query ?? '').trim().toLowerCase();
  const vegetarianOnly = Boolean(options.vegetarianOnly);

  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (vegetarianOnly && !item.vegetarian) {
      return false;
    }
    if (query) {
      const haystack = `${item.name} ${item.description} ${item.category} ${item.dietary.join(' ')}`.toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export interface ReservationInput {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests?: string;
}

export function validateReservationForm(
  input: ReservationInput,
  todayIso?: string
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  const today = todayIso ?? new Date().toISOString().slice(0, 10);
  if (!input.date) {
    errors.date = 'Please select a preferred date.';
  } else if (input.date < today) {
    errors.date = 'Please choose today or a future date.';
  }
  if (!input.time) {
    errors.time = 'Please choose a dining time.';
  }
  const guestNum = Number(input.guests);
  if (!input.guests || Number.isNaN(guestNum) || guestNum < 1 || guestNum > 20) {
    errors.guests = 'Please enter between 1 and 20 guests.';
  }
  return errors;
}

export interface CateringInput {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guests: string;
  eventDate: string;
  message: string;
}

export function validateCateringForm(
  input: CateringInput,
  todayIso?: string
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!input.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }
  const guestNum = Number(input.guests);
  if (!input.guests || Number.isNaN(guestNum) || guestNum < 6 || guestNum > 300) {
    errors.guests = 'Please estimate between 6 and 300 guests.';
  }
  const today = todayIso ?? new Date().toISOString().slice(0, 10);
  if (!input.eventDate) {
    errors.eventDate = 'Please select a target event date.';
  } else if (input.eventDate < today) {
    errors.eventDate = 'Please choose today or a future date.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your gathering (at least 10 characters).';
  }
  return errors;
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateContactForm(input: ContactInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }
  return errors;
}

export interface CheckoutInput {
  fullName: string;
  email: string;
  phone: string;
  fulfillment: 'pickup' | 'delivery';
  address?: string;
}

export function validateCheckoutForm(input: CheckoutInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (input.fulfillment === 'delivery' && (!input.address || input.address.trim().length < 6)) {
    errors.address = 'Please provide a delivery street address placeholder.';
  }
  return errors;
}

export function validateNewsletterEmail(email: string): string | null {
  if (!email.trim()) {
    return 'Please enter an email address.';
  }
  if (!isValidEmail(email)) {
    return 'Please enter a valid email address.';
  }
  return null;
}
