// src/store/wishlist.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistStore {
  items: number[];
  addItem: (id: number) => void;
  removeItem: (id: number) => void;
  toggleItem: (id: number) => void;
  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (id) => {
        if (!get().items.includes(id)) {
          set({ items: [...get().items, id] });
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter(i => i !== id) });
      },
      
      toggleItem: (id) => {
        if (get().items.includes(id)) {
          get().removeItem(id);
        } else {
          get().addItem(id);
        }
      },
      
      isInWishlist: (id) => {
        return get().items.includes(id);
      }
    }),
    {
      name: 'wishlist-storage'
    }
  )
);