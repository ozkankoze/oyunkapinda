"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import type { CartItem, Product } from "./types";

/* ============================================================
   Sepet
   ============================================================ */
interface CartState {
  items: CartItem[];
  add: (product: Product, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === product.id
                  ? { ...i, quantity: Math.min(i.quantity + quantity, 99) }
                  : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                title: product.title,
                slug: product.slug,
                image: product.image,
                price: product.price,
                quantity,
              },
            ],
          };
        }),
      remove: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId ? { ...i, quantity: Math.min(quantity, 99) } : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "oyunkapinda-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/* ============================================================
   Favoriler
   ============================================================ */
interface FavoriteState {
  ids: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
}

export const useFavorites = create<FavoriteState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) =>
        set((state) => ({
          ids: state.ids.includes(productId)
            ? state.ids.filter((id) => id !== productId)
            : [...state.ids, productId],
        })),
      has: (productId) => get().ids.includes(productId),
    }),
    {
      name: "oyunkapinda-favorites",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/* ============================================================
   Hidratasyon yardımcısı

   localStorage yalnızca tarayıcıda var. Sunucuda üretilen HTML ile
   ilk istemci render'ı birebir aynı olmazsa React hidratasyon hatası
   verir. Bu hook sunucuda ve ilk istemci render'ında false, hidratasyon
   tamamlandıktan sonra true döner; böylece sepet adedi gibi kalıcı
   değerler yalnızca hidratasyon sonrası gösterilir.

   useSyncExternalStore kullanılıyor çünkü bu tam olarak "React dışı bir
   kaynaktan okuma" durumu: getServerSnapshot sunucu değerini (false),
   getSnapshot istemci değerini (true) verir. Efekt içinde setState
   çağırmaya gerek kalmaz — davranış aynı, cascading render olmaz.
   ============================================================ */
const subscribeNoop = () => () => {};
const getHydratedSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

export function useHydrated() {
  return useSyncExternalStore(
    subscribeNoop,
    getHydratedSnapshot,
    getHydratedServerSnapshot,
  );
}

/** Sepetteki toplam ürün adedi — hidratasyon öncesi 0 */
export function useCartCount() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  if (!hydrated) return 0;
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

/** Sepet toplamı (TL) — hidratasyon öncesi 0 */
export function useCartTotal() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  if (!hydrated) return 0;
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}
