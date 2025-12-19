import { create } from "zustand"

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  isLoggedIn: boolean
}

interface AuthState {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string) => void
  signup: (name: string, email: string, password: string) => void
  guestBrowse: () => void
  logout: () => void
  updateProfile: (user: Partial<User>) => void
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,

  login: (email, password) => {
    // Simulate login
    if (email && password) {
      set({
        user: {
          id: "1",
          name: "User",
          email,
          isLoggedIn: true,
        },
        isLoggedIn: true,
      })
    }
  },

  signup: (name, email, password) => {
    if (name && email && password) {
      set({
        user: {
          id: Math.random().toString(),
          name,
          email,
          isLoggedIn: true,
        },
        isLoggedIn: true,
      })
    }
  },

  guestBrowse: () =>
    set({
      user: {
        id: "guest",
        name: "Guest",
        email: "",
        isLoggedIn: true,
      },
      isLoggedIn: true,
    }),

  logout: () =>
    set({
      user: null,
      isLoggedIn: false,
    }),

  updateProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
}))
