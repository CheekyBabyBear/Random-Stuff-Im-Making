"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { defaultGames, type Game } from "@/lib/games"

interface GameContextType {
  games: Game[]
  updateGame: (id: string, updates: Partial<Game>) => void
}

const GameContext = createContext<GameContextType | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [games, setGames] = useState<Game[]>(defaultGames)

  function updateGame(id: string, updates: Partial<Game>) {
    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
    )
  }

  return (
    <GameContext.Provider value={{ games, updateGame }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGames() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error("useGames must be used within a GameProvider")
  return ctx
}
