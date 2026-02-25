"use client"

import Image from "next/image"
import { ArrowRight, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useGames } from "@/lib/game-context"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useToastNotification } from "@/lib/toast-context"

export function HeroSection() {
  const { games } = useGames()
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()
  const { showToast } = useToastNotification()

  const heroGame = games.find((g) => g.id === "1") ?? games[0]
  if (!heroGame) return null

  const wishlisted = isInWishlist(heroGame.id)

  return (
    <section className="relative min-h-[520px] overflow-hidden lg:min-h-[600px]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={heroGame.image}
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-4 py-24 lg:min-h-[600px] lg:px-8">
        <div className="max-w-xl">
          <div className="mb-6 flex items-center gap-3">
            <Badge className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              New Release
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                {heroGame.rating} / 5.0
              </span>
            </div>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            <span className="text-balance">{heroGame.title}</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <span className="text-pretty">{heroGame.description}</span>
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {heroGame.platform.map((p) => (
              <span
                key={p}
                className="rounded bg-secondary px-2 py-1 text-xs font-medium text-muted-foreground"
              >
                {p}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => {
                addToCart(heroGame)
                showToast(`${heroGame.title} added to cart`)
              }}
            >
              {heroGame.price === 0
                ? "Get Free"
                : `Buy Now - $${heroGame.price.toFixed(2)}`}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={`border-border hover:bg-secondary ${
                wishlisted
                  ? "text-primary border-primary/40"
                  : "text-foreground"
              }`}
              onClick={() => {
                addToWishlist(heroGame)
                showToast(
                  wishlisted
                    ? `${heroGame.title} already in wishlist`
                    : `${heroGame.title} added to wishlist`
                )
              }}
            >
              <Heart
                className={`mr-2 h-4 w-4 ${wishlisted ? "fill-primary" : ""}`}
              />
              {wishlisted ? "Wishlisted" : "Add to Wishlist"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
