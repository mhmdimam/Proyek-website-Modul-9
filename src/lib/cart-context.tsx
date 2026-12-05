"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, CustomDrinkInput, MenuItem } from "@/types";

interface CartNotice {
  id: number;
  message: string;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isCartOpen: boolean;
  notice: CartNotice | null;
  openCart: () => void;
  closeCart: () => void;
  addMenuItem: (item: MenuItem) => void;
  addCustomDrink: (drink: CustomDrinkInput) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  dismissNotice: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notice, setNotice] = useState<CartNotice | null>(null);

  const notify = useCallback((message: string) => {
    setNotice({ id: Date.now() + Math.random(), message });
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addMenuItem = useCallback(
    (item: MenuItem) => {
      setItems((currentItems) => {
        const existingItem = currentItems.find(
          (cartItem) =>
            cartItem.kind === "menu" && cartItem.menuItemId === item.id,
        );

        if (existingItem) {
          return currentItems.map((cartItem) =>
            cartItem.id === existingItem.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          );
        }

        return [
          ...currentItems,
          {
            id: createId(`menu-${item.id}`),
            menuItemId: item.id,
            name: item.name,
            category: item.category,
            unitPrice: item.price,
            quantity: 1,
            kind: "menu",
          },
        ];
      });

      notify(`${item.name} ditambahkan ke keranjang.`);
    },
    [notify],
  );

  const addCustomDrink = useCallback(
    (drink: CustomDrinkInput) => {
      setItems((currentItems) => [
        ...currentItems,
        {
          id: createId("custom"),
          name: drink.name,
          category: "custom",
          unitPrice: drink.unitPrice,
          quantity: 1,
          kind: "custom",
          customization: drink.customization,
        },
      ]);

      notify(`${drink.name} racikanmu masuk keranjang.`);
    },
    [notify],
  );

  const incrementItem = useCallback((id: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decrementItem = useCallback((id: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      ),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      isCartOpen,
      notice,
      openCart,
      closeCart,
      addMenuItem,
      addCustomDrink,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      dismissNotice,
    }),
    [
      items,
      itemCount,
      subtotal,
      isCartOpen,
      notice,
      openCart,
      closeCart,
      addMenuItem,
      addCustomDrink,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      dismissNotice,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart harus digunakan di dalam CartProvider.");
  }

  return context;
}
