import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItemType = 'service' | 'product';

export interface CartItem {
  cartItemId: string; // Unique ID for the item in the cart (e.g. random string)
  type: CartItemType;
  itemId: string; // service_id or product_id
  variantId: string; // service_variant_id or product_variant_id
  slotId?: string; // Optional booking slot for services
  name: string;
  variantName: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  image?: string;
  // Extra metadata
  dateString?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, 'cartItemId'>) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
  toggleCart: () => void;
  getTotals: () => { subtotal: number; itemsCount: number };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (item) => set((state) => {
        // For products, if the exact same variant is added, just increase quantity
        if (item.type === 'product') {
          const existingItemIndex = state.items.findIndex(
            (i) => i.itemId === item.itemId && i.variantId === item.variantId && i.type === 'product'
          );
          
          if (existingItemIndex > -1) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += item.quantity;
            return { items: newItems, isOpen: true }; // Auto-open cart
          }
        }
        
        // For services (which have specific slots/dates), or new products, add as new row
        return { 
          items: [...state.items, { ...item, cartItemId: Math.random().toString(36).substring(2, 9) }],
          isOpen: true
        };
      }),
      
      removeItem: (cartItemId) => set((state) => ({
        items: state.items.filter((i) => i.cartItemId !== cartItemId)
      })),
      
      updateQuantity: (cartItemId, quantity) => set((state) => ({
        items: state.items.map((i) => 
          i.cartItemId === cartItemId ? { ...i, quantity: Math.max(1, quantity) } : i
        )
      })),
      
      clearCart: () => set({ items: [] }),
      
      setIsOpen: (isOpen) => set({ isOpen }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      getTotals: () => {
        const state = get();
        return {
          subtotal: state.items.reduce((total, item) => total + (item.price * item.quantity), 0),
          itemsCount: state.items.reduce((count, item) => count + item.quantity, 0)
        };
      }
    }),
    {
      name: 'mystic-cart-storage',
    }
  )
);
