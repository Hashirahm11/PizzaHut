import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  addItemToCart,
  calculateCartTotals,
  removeCartItem,
  updateCartItemQty,
  type CartItem,
  type CartTotals,
} from '../utils/storeLogic';

const STORAGE_KEY = 'forno_rosso_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  isDrawerOpen: boolean;
  lastAddedName: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: { id: string; name: string; price: number; category: string; image?: string }, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedName) return;
    const timer = window.setTimeout(() => setLastAddedName(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lastAddedName]);

  const value = useMemo<CartContextValue>(() => {
    const totals = calculateCartTotals(items);
    return {
      items,
      totals,
      isDrawerOpen,
      lastAddedName,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem: (item, qty = 1) => {
        setItems((prev) => addItemToCart(prev, item, qty));
        setLastAddedName(item.name);
      },
      updateQty: (id, qty) => setItems((prev) => updateCartItemQty(prev, id, qty)),
      removeItem: (id) => setItems((prev) => removeCartItem(prev, id)),
      clearCart: () => setItems([]),
    };
  }, [items, isDrawerOpen, lastAddedName]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
