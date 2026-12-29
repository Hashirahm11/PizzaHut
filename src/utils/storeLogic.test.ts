import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  updateCartItemQty,
  removeCartItem,
  calculateCartTotals,
  filterMenuItems,
  validateReservationForm,
  validateCateringForm,
  validateContactForm,
  validateCheckoutForm,
  validateNewsletterEmail,
} from './storeLogic';
import { MENU_ITEMS } from '../data/menuData';

test('cart operations add, merge, update, remove, and compute totals accurately', () => {
  const baseItem = { id: 'nap-margherita', name: 'Margherita Verace', price: 21, category: 'Neapolitan Pizza' };
  const secondItem = { id: 'des-tiramisu', name: 'Tiramisù Classico', price: 12, category: 'Desserts' };

  let cart = addItemToCart([], baseItem);
  cart = addItemToCart(cart, baseItem, 2);
  cart = addItemToCart(cart, secondItem, 1);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 3);

  const totals = calculateCartTotals(cart, 0.08);
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotal, 75);
  assert.equal(totals.estimatedTax, 6);
  assert.equal(totals.total, 81);

  cart = updateCartItemQty(cart, baseItem.id, 1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartItemQty(cart, secondItem.id, 0);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, baseItem.id);
  assert.equal(cart.length, 0);
});

test('filterMenuItems handles category, vegetarian flag, and search queries', () => {
  assert.ok(MENU_ITEMS.length >= 30);

  const neapolitan = filterMenuItems(MENU_ITEMS, { category: 'Neapolitan Pizza' });
  assert.equal(neapolitan.length, 3);

  const vegNeapolitan = filterMenuItems(MENU_ITEMS, { category: 'Neapolitan Pizza', vegetarianOnly: true });
  assert.equal(vegNeapolitan.length, 2);

  const searchMatches = filterMenuItems(MENU_ITEMS, { query: 'tiramisù' });
  assert.equal(searchMatches.length, 1);
  assert.equal(searchMatches[0].id, 'des-tiramisu');

  const noMatches = filterMenuItems(MENU_ITEMS, { query: 'unicorn-pizza-xyz' });
  assert.equal(noMatches.length, 0);
});

test('reservation form validation enforces required fields and prevents past dates', () => {
  const emptyErrors = validateReservationForm(
    { fullName: '', email: 'bad', phone: '123', date: '2026-01-01', time: '', guests: '0' },
    '2026-12-28'
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.date);
  assert.ok(emptyErrors.time);
  assert.ok(emptyErrors.guests);

  const validErrors = validateReservationForm(
    {
      fullName: 'Giulia Rossi',
      email: 'giulia@example.com',
      phone: '555-234-5678',
      date: '2026-12-30',
      time: '7:00 PM',
      guests: '4',
    },
    '2026-12-28'
  );
  assert.deepEqual(validErrors, {});
});

test('catering, contact, checkout, and newsletter validators catch invalid input', () => {
  assert.ok(
    validateCateringForm(
      { name: 'A', email: 'x', phone: '1', eventType: '', guests: '2', eventDate: '2026-01-01', message: 'hi' },
      '2026-12-28'
    ).guests
  );
  assert.deepEqual(
    validateCateringForm(
      {
        name: 'Marco Bellini',
        email: 'marco@example.com',
        phone: '555-999-0000',
        eventType: 'Private Dining',
        guests: '24',
        eventDate: '2027-01-15',
        message: 'Evening family gathering with wood-fired pizzas.',
      },
      '2026-12-28'
    ),
    {}
  );

  assert.ok(validateContactForm({ name: '', email: '', subject: '', message: 'short' }).message);
  assert.deepEqual(
    validateContactForm({
      name: 'Elena Conti',
      email: 'elena@example.com',
      subject: 'Dietary Question',
      message: 'Do you offer vegetarian pizza options for groups?',
    }),
    {}
  );

  assert.ok(
    validateCheckoutForm({
      fullName: 'Luca',
      email: 'luca@example.com',
      phone: '555-111-2222',
      fulfillment: 'delivery',
      address: '',
    }).address
  );
  assert.deepEqual(
    validateCheckoutForm({
      fullName: 'Luca Verdi',
      email: 'luca@example.com',
      phone: '555-111-2222',
      fulfillment: 'pickup',
    }),
    {}
  );

  assert.ok(validateNewsletterEmail(''));
  assert.ok(validateNewsletterEmail('not-an-email'));
  assert.equal(validateNewsletterEmail('guest@example.com'), null);
});
