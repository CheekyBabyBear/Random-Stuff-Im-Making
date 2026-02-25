"use client"

import Image from "next/image"
import { X, Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export function WishlistDrawer() {
  const { items, isOpen, setIsOpen, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <Heart className="h-5 w-5 text-primary" />
            <h2 className="font-serif text-lg font-bold text-foreground">
              Wishlist
            </h2>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {items.length}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close wishlist</span>
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <Heart className="h-12 w-12 text-muted-foreground/40" />
              <div>
                <p className="font-serif font-semibold text-foreground">
                  Your wishlist is empty
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Save games you are interested in
                </p>
              </div>
              <Button
                onClick={() => setIsOpen(false)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Browse Games
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((game) => (
                <div
                  key={game.id}
                  className="flex gap-4 rounded-lg border border-border bg-secondary/30 p-3"
                >
                  <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={game.image}
                      alt={game.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-sm font-semibold text-foreground">
                        {game.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {game.tags.join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm font-bold text-foreground">
                        {game.price === 0
                          ? "Free"
                          : `$${game.price.toFixed(2)}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 border-border text-xs text-foreground hover:bg-secondary"
                          onClick={() => {
                            addToCart(game)
                            removeFromWishlist(game.id)
                          }}
                        >
                          <ShoppingCart className="mr-1 h-3 w-3" />
                          Buy
                        </Button>
                        <button
                          onClick={() => removeFromWishlist(game.id)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
