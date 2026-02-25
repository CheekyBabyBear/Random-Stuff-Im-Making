"use client"

import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useGames } from "@/lib/game-context"
import { useCart } from "@/lib/cart-context"
import { useToastNotification } from "@/lib/toast-context"

export function FeaturedGames() {
  const { games } = useGames()
  const { addToCart } = useCart()
  const { showToast } = useToastNotification()
  const featured = games.filter((g) => g.featured)

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Featured
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            <span className="text-balance">Top Picks This Week</span>
          </h2>
        </div>
        <Button
          variant="ghost"
          className="hidden text-muted-foreground hover:text-foreground md:inline-flex"
          onClick={() => document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })}
        >
          View All
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((game, i) => (
          <div
            key={game.id}
            className={`group relative overflow-hidden rounded-lg border border-border bg-card ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
            <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
              <Image
                src={game.image}
                alt={game.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {game.tags.map((tag) => (
                    <Badge key={tag} className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
                      {tag}
                    </Badge>
                  ))}
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    <span className="text-xs text-muted-foreground">{game.rating}</span>
                  </div>
                </div>

                <h3
                  className={`font-serif font-bold text-foreground ${
                    i === 0 ? "text-2xl md:text-3xl" : "text-xl"
                  }`}
                >
                  {game.title}
                </h3>

                <div className="mt-3 flex items-center gap-4">
                  <span className="font-serif text-xl font-bold text-foreground">
                    {game.price === 0 ? "Free" : `$${game.price.toFixed(2)}`}
                  </span>
                  {game.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${game.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <Button
                    size="sm"
                    className="ml-auto bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => {
                      addToCart(game)
                      showToast(`${game.title} added to cart`)
                    }}
                  >
                    {game.price === 0 ? "Get Free" : "Buy Now"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
