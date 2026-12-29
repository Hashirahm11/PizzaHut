import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/storeLogic';

export function CartDrawer() {
  const { items, totals, isDrawerOpen, closeDrawer, updateQty, removeItem, clearCart } = useCart();
  const [confirmClear, setConfirmClear] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) {
      setConfirmClear(false);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Cart"
    >
      <div
        className="absolute inset-0 bg-[#211F1C]/55 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />

      <aside
        ref={dialogRef}
        className="relative z-10 w-full max-w-md bg-[#F7F1E7] text-[#211F1C] h-full flex flex-col border-l border-[#211F1C]/12 shadow-2xl"
      >
        <div className="px-6 py-5 border-b border-[#211F1C]/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#211F1C]">Your Order</h2>
            <p className="text-xs text-[#36322D]/70 tabular-nums mt-0.5">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close order cart"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#EBE2D3] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#641F2B]/50 mb-4" aria-hidden="true" />
              <p className="text-xl font-bold text-[#211F1C]">Your cart is empty</p>
              <p className="text-sm text-[#36322D]/75 mt-2 max-w-xs">
                Browse our menu or regional pizza collection to begin a demo order.
              </p>
              <Link
                to="/menu"
                onClick={closeDrawer}
                className="mt-6 px-6 py-3 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] hover:bg-[#4B151F] transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#211F1C]/10">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#641F2B]">{item.category}</p>
                    <p className="text-base font-bold text-[#211F1C] leading-snug mt-0.5">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#36322D]/75 tabular-nums mt-0.5">
                      {formatCurrency(item.price)} each
                    </p>
                    <div className="mt-3 inline-flex items-center rounded-full border border-[#211F1C]/18 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#EBE2D3] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#EBE2D3] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <span className="text-sm font-bold tabular-nums">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#36322D]/55 hover:text-[#641F2B] p-2 rounded-full hover:bg-[#EBE2D3] cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#211F1C]/10 bg-[#FBF8F3] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#36322D]/80">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#36322D]/80">
                <span>Estimated Tax (8% demo)</span>
                <span className="tabular-nums font-medium">{formatCurrency(totals.estimatedTax)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#211F1C] pt-2 border-t border-[#211F1C]/10">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatCurrency(totals.total)}</span>
              </div>
            </div>

            {confirmClear ? (
              <div className="rounded-xl border border-[#641F2B]/25 bg-[#F7F1E7] p-3 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#211F1C]">Remove all items from cart?</p>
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
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs font-semibold text-[#36322D]/70 hover:text-[#641F2B] transition-colors cursor-pointer underline underline-offset-4"
                >
                  Clear Cart
                </button>
                <Link
                  to="/order"
                  onClick={closeDrawer}
                  className="flex-1 py-3 px-6 text-center rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] hover:bg-[#4B151F] transition-colors"
                >
                  Proceed to Demo Checkout
                </Link>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
