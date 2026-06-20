import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { MenuItem } from '@/types/database'

export interface CartItem {
  menuItem: MenuItem
  quantity: number
  notes?: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (menuItem: MenuItem, quantity?: number, notes?: string) => void
  removeItem: (menuItemId: string) => void
  updateQuantity: (menuItemId: string, quantity: number) => void
  updateNotes: (menuItemId: string, notes: string) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'restaurant_cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (stored) {
        try {
          return JSON.parse(stored)
        } catch {
          return []
        }
      }
    }
    return []
  })

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (menuItem: MenuItem, quantity = 1, notes?: string) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.menuItem.id === menuItem.id)

      if (existingIndex > -1) {
        const newItems = [...prev]
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
          notes: notes || newItems[existingIndex].notes,
        }
        return newItems
      }

      return [...prev, { menuItem, quantity, notes }]
    })
  }

  const removeItem = (menuItemId: string) => {
    setItems(prev => prev.filter(item => item.menuItem.id !== menuItemId))
  }

  const updateQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId)
      return
    }

    setItems(prev =>
      prev.map(item =>
        item.menuItem.id === menuItemId ? { ...item, quantity } : item
      )
    )
  }

  const updateNotes = (menuItemId: string, notes: string) => {
    setItems(prev =>
      prev.map(item =>
        item.menuItem.id === menuItemId ? { ...item, notes } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
    localStorage.removeItem(CART_STORAGE_KEY)
  }

  const total = items.reduce(
    (sum, item) => sum + Number(item.menuItem.price) * item.quantity,
    0
  )

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    updateNotes,
    clearCart,
    total,
    itemCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
