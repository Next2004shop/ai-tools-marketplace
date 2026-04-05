import { create } from 'zustand'
import { User, Subscription } from '@/types'

interface UserStore {
  user: User | null
  subscription: Subscription | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  
  setUser: (user: User | null) => void
  setSubscription: (subscription: Subscription | null) => void
  setIsAuthenticated: (value: boolean) => void
  setIsLoading: (value: boolean) => void
  setError: (error: string | null) => void
  logout: () => void
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  subscription: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  setUser: (user) => set({ user }),
  setSubscription: (subscription) => set({ subscription }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  logout: () => set({
    user: null,
    subscription: null,
    isAuthenticated: false,
    error: null,
  }),
}))
