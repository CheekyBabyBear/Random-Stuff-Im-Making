"use client"

import Image from "next/image"
import { Star, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Game } from "@/lib/games"
import { useCart } from "@/lib/cart-context"
import { useToastNotification } from "@/lib/toast-context"

export function GameCard({ game }: { game: Game }) {
  const { addToCart } = useCart()
  const { showToast } = useToastNotification()

  const hasDiscount = game.originalPrice && game.originalPrice > game.price
  const discountPercent = hasDiscount
    ? Math.round(((game.originalPrice! - game.price) / game.originalPrice!) * 100)
    : 0

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={game.image}
          alt={game.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        {hasDiscount && (
          <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
            -{discountPercent}%
          </Badge>
        )}

        {game.price === 0 && (
          <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">
            Free to Play
          </Badge>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex translate-y-2 gap-2 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            size="sm"
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => {
              addToCart(game)
              showToast(`${game.title} added to cart`)
            }}
          >
            <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
            {game.price === 0 ? "Get Free" : "Add to Cart"}
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {game.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-secondary text-secondary-foreground text-xs"
            >
              {tag}
            </Badge>
          ))}
          <div className="flex items-center gap-0.5">
            <Star className="h-3 w-3 fill-primary text-primary" />
            <span className="text-xs text-muted-foreground">{game.rating}</span>
          </div>
        </div>

        <h3 className="font-serif text-base font-semibold text-foreground">
          {game.title}
        </h3>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          {game.price === 0 ? (
            <span className="font-serif text-lg font-bold text-primary">Free</span>
          ) : (
            <>
              <span className="font-serif text-lg font-bold text-foreground">
                ${game.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-muted-foreground line-through">
                  ${game.originalPrice!.toFixed(2)}
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-1 pt-1">
          {game.platform.map((p) => (
            <span
              key={p}
              className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
