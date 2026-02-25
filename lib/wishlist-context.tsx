"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import type { Game } from "@/lib/games"

interface WishlistContextType {
  items: Game[]
  addToWishlist: (game: Game) => void
  removeFromWishlist: (gameId: string) => void
  isInWishlist: (gameId: string) => boolean
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Game[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addToWishlist = useCallback((game: Game) => {
    setItems((prev) => {
      if (prev.find((g) => g.id === game.id)) return prev
      return [...prev, game]
    })
  }, [])

  const removeFromWishlist = useCallback((gameId: string) => {
    setItems((prev) => prev.filter((g) => g.id !== gameId))
  }, [])

  const isInWishlist = useCallback(
    (gameId: string) => items.some((g) => g.id === gameId),
    [items]
  )

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider")
  return ctx
}
