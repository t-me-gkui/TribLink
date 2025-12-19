import { create } from "zustand"

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  section: "products" | "cuisine" | "arogya"
}

export interface WishlistItem {
  id: number
  name: string
  price: number
  image: string
  section: "products" | "cuisine" | "arogya"
}

interface StoreState {
  cart: CartItem[]
  wishlist: WishlistItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number) => void
  updateCartQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  addToWishlist: (item: WishlistItem) => void
  removeFromWishlist: (id: number) => void
  isInWishlist: (id: number) => boolean
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],

  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((c) => c.id === item.id)
      if (existing) {
        return {
          cart: state.cart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + item.quantity } : c)),
        }
      }
      return { cart: [...state.cart, item] }
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((c) => c.id !== id),
    })),

  updateCartQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((c) => (c.id === id ? { ...c, quantity } : c)),
    })),

  clearCart: () => set({ cart: [] }),

  addToWishlist: (item) =>
    set((state) => {
      const exists = state.wishlist.find((w) => w.id === item.id)
      if (!exists) {
        return { wishlist: [...state.wishlist, item] }
      }
      return state
    }),

  removeFromWishlist: (id) =>
    set((state) => ({
      wishlist: state.wishlist.filter((w) => w.id !== id),
    })),

  isInWishlist: (id) => get().wishlist.some((w) => w.id === id),
}))
