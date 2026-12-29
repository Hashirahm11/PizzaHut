import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../../data/menuData';
import { useCart } from '../../context/CartContext';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  filterMenuItems,
  formatCurrency,
  validateCheckoutForm,
  type CartItem,
} from '../../utils/storeLogic';

interface DemoReceipt {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  estimatedTax: number;
  total: number;
  fullName: string;
  fulfillment: 'pickup' | 'delivery';
  address?: string;
}

export function OrderingPage() {
  useDocumentMeta(
    'Online Ordering',
    'Browse the FORNO ROSSO menu, build your cart with localStorage persistence, and preview our demonstrative checkout flow.'
  );

  const { items, totals, addItem, updateQty, removeItem, clearCart } = useCart();
  const [category, setCategory] = useState<MenuCategory | 'All'>('Neapolitan Pizza');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [checkout, setCheckout] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const catalog = useMemo(
    () => filterMenuItems(MENU_ITEMS, { category }),
    [category]
  );

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    const validationErrors = validateCheckoutForm({
      ...checkout,
      fulfillment,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    window.setTimeout(() => {
      setReceipt({
        orderNumber: `FR-${Math.floor(1000 + Math.random() * 9000)}`,
        items: [...items],
        subtotal: totals.subtotal,
        estimatedTax: totals.estimatedTax,
        total: totals.total,
        fullName: checkout.fullName,
        fulfillment,
        address: fulfillment === 'delivery' ? checkout.address : undefined,
      });
      clearCart();
      setConfirmClear(false);
      setIsSubmitting(false);
    }, 300);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E7] border border-[#211F1C]/18 text-sm focus:outline-none focus:border-[#641F2B] transition-colors';

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Online Ordering"
        title="Build Your Order"
        description="Cart items save automatically to your browser. Checkout is strictly demonstrative—no payment gateway or real order is processed."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Online Ordering' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-16">
        {receipt && (
          <div
            role="status"
            className="mb-10 rounded-2xl bg-[#FBF8F3] border border-[#68734B]/45 p-8 space-y-5 shadow-xs"
          >
            <div className="flex items-center gap-2.5 text-[#68734B]">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.12em] uppercase">
                Demo Order Summary · {receipt.orderNumber}
              </span>
            </div>
            <h2 className="text-2xl font-bold">Thank you, {receipt.fullName}.</h2>
            <p className="text-sm text-[#36322D]/82">
              This is a simulated {receipt.fulfillment} order receipt for frontend preview only. No
              charge was made and nothing was sent to a kitchen.
            </p>
            <ul className="divide-y divide-[#211F1C]/10 border-y border-[#211F1C]/10 text-sm">
              {receipt.items.map((item) => (
                <li key={item.id} className="py-2.5 flex justify-between gap-4">
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <span className="tabular-nums font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between text-base font-bold">
              <span>Simulated Total (incl. 8% demo tax)</span>
              <span className="tabular-nums">{formatCurrency(receipt.total)}</span>
            </div>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="px-6 py-2.5 rounded-full border border-[#211F1C]/20 text-xs font-semibold cursor-pointer"
            >
              Start Another Demo Order
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            <div
              role="tablist"
              aria-label="Order categories"
              className="flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-3 border-b border-[#211F1C]/10"
            >
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all duration-200 ${
                      active
                        ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B] shadow-xs'
                        : 'bg-[#FBF8F3] text-[#211F1C]/80 border-[#211F1C]/14 hover:border-[#641F2B] hover:text-[#641F2B]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {catalog.map((item) => (
                <article
                  key={item.id}
                  className="group h-full flex flex-col rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  {item.image && (
                    <div className="aspect-[16/10] overflow-hidden bg-[#EBE2D3]">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt || item.name}
                        className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#641F2B]">{item.category}</p>
                        <h2 className="text-lg font-bold text-[#211F1C] mt-0.5">
                          {item.name}
                        </h2>
                      </div>
                      <span className="text-base font-bold tabular-nums shrink-0 pt-3">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#36322D]/78 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          category: item.category,
                          image: item.image,
                        })
                      }
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#211F1C] text-[#F7F1E7] text-xs font-semibold hover:bg-[#641F2B] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#211F1C]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#641F2B]" aria-hidden="true" />
                <h2 className="text-lg font-bold">Order Summary</h2>
              </div>
              <span className="text-xs font-medium text-[#36322D]/70 tabular-nums">
                {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {items.length === 0 ? (
              <p className="text-sm text-[#36322D]/72 py-6 text-center">
                Select dishes from the menu to start your demo order.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-[#211F1C]/10 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.id} className="py-3.5 flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold leading-snug">{item.name}</p>
                        <div className="mt-2 inline-flex items-center rounded-full border border-[#211F1C]/18 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EBE2D3] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EBE2D3] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="text-sm font-bold tabular-nums">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#36322D]/50 hover:text-[#641F2B] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5 text-sm border-t border-[#211F1C]/10 pt-4">
                  <div className="flex justify-between text-[#36322D]/80">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">{formatCurrency(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#36322D]/80">
                    <span>Estimated Tax (8% demo)</span>
                    <span className="tabular-nums font-medium">{formatCurrency(totals.estimatedTax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-[#211F1C]/10">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrency(totals.total)}</span>
                  </div>
                </div>

                {confirmClear ? (
                  <div className="rounded-xl border border-[#641F2B]/25 bg-[#F7F1E7] p-3 flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#211F1C]">Clear all cart items?</p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#211F1C]/20 cursor-pointer"
                      >
                        Keep
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          clearCart();
                          setConfirmClear(false);
                        }}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#641F2B] text-[#F7F1E7] cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="text-xs font-semibold text-[#36322D]/68 hover:text-[#641F2B] transition-colors cursor-pointer underline underline-offset-4"
                  >
                    Clear Cart
                  </button>
                )}

                <form onSubmit={handleCheckout} noValidate className="space-y-4 pt-4 border-t border-[#211F1C]/10">
                  <div className="grid grid-cols-2 rounded-full bg-[#EBE2D3]/70 p-1">
                    {(['pickup', 'delivery'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={fulfillment === mode}
                        onClick={() => setFulfillment(mode)}
                        className={`py-2 rounded-full text-xs font-semibold capitalize cursor-pointer transition-all duration-200 ${
                          fulfillment === mode
                            ? 'bg-[#641F2B] text-[#F7F1E7] shadow-xs'
                            : 'text-[#211F1C]/75 hover:text-[#211F1C]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label htmlFor="ord-name" className="block text-xs font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="ord-name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'ord-name-err' : undefined}
                      value={checkout.fullName}
                      onChange={(e) => setCheckout((c) => ({ ...c, fullName: e.target.value }))}
                      className={inputClass}
                    />
                    {errors.fullName && <p id="ord-name-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="ord-email" className="block text-xs font-semibold mb-1.5">
                      Email *
                    </label>
                    <input
                      id="ord-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'ord-email-err' : undefined}
                      value={checkout.email}
                      onChange={(e) => setCheckout((c) => ({ ...c, email: e.target.value }))}
                      className={inputClass}
                    />
                    {errors.email && <p id="ord-email-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="ord-phone" className="block text-xs font-semibold mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="ord-phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'ord-phone-err' : undefined}
                      value={checkout.phone}
                      onChange={(e) => setCheckout((c) => ({ ...c, phone: e.target.value }))}
                      className={inputClass}
                    />
                    {errors.phone && <p id="ord-phone-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.phone}</p>}
                  </div>

                  {fulfillment === 'delivery' && (
                    <div>
                      <label htmlFor="ord-address" className="block text-xs font-semibold mb-1.5">
                        Delivery Address *
                      </label>
                      <input
                        id="ord-address"
                        type="text"
                        autoComplete="street-address"
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? 'ord-address-err' : undefined}
                        value={checkout.address}
                        onChange={(e) => setCheckout((c) => ({ ...c, address: e.target.value }))}
                        placeholder="Street placeholder, apt, city"
                        className={inputClass}
                      />
                      {errors.address && <p id="ord-address-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.address}</p>}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Processing Demo Order...' : 'Place Demo Order'}
                  </button>
                  <p className="text-[11px] text-[#36322D]/65 text-center leading-relaxed">
                    Demonstrative checkout only — no payment gateway is connected.
                  </p>
                </form>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
