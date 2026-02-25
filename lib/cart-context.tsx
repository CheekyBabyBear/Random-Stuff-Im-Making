"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import type { Game } from "@/lib/games"

export interface CartItem {
  game: Game
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (game: Game) => void
  removeFromCart: (gameId: string) => void
  updateQuantity: (gameId: string, quantity: number) => void
  clearCart: () => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = useCallback((game: Game) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.game.id === game.id)
      if (existing) {
        return prev.map((i) =>
          i.game.id === game.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { game, quantity: 1 }]
    })
    setIsOpen(true)
  }, [])

  const removeFromCart = useCallback((gameId: string) => {
    setItems((prev) => prev.filter((i) => i.game.id !== gameId))
  }, [])

  const updateQuantity = useCallback((gameId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.game.id !== gameId))
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.game.id === gameId ? { ...i, quantity } : i
        )
      )
    }
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const total = items.reduce(
    (sum, item) => sum + item.game.price * item.quantity,
    0
  )
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isOpen,
        setIsOpen,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
