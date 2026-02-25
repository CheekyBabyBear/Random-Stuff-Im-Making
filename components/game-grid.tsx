"use client"

import { useState } from "react"
import { GameCard } from "@/components/game-card"
import { categories } from "@/lib/games"
import { useGames } from "@/lib/game-context"

export function GameGrid() {
  const { games } = useGames()
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered =
    activeCategory === "All"
      ? games
      : games.filter((g) => g.tags.includes(activeCategory))

  return (
    <section id="browse" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          Browse
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          <span className="text-balance">All Games</span>
        </h2>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex h-48 items-center justify-center rounded-lg border border-border bg-card">
          <p className="text-muted-foreground">No games found in this category.</p>
        </div>
      )}
    </section>
  )
}
