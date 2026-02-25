"use client"

import Image from "next/image"
import { X, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, total, clearCart } =
    useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <h2 className="font-serif text-lg font-bold text-foreground">
              Your Cart
            </h2>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close cart</span>
          </Button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <ShoppingCart className="h-12 w-12 text-muted-foreground/40" />
              <div>
                <p className="font-serif font-semibold text-foreground">
                  Your cart is empty
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse games and add them to your cart
                </p>
              </div>
              <Button
                onClick={() => setIsOpen(false)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.game.id}
                  className="flex gap-4 rounded-lg border border-border bg-secondary/30 p-3"
                >
                  <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.game.image}
                      alt={item.game.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-sm font-semibold text-foreground">
                        {item.game.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {item.game.tags.join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.game.id, item.quantity - 1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.game.id, item.quantity + 1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-sm font-bold text-foreground">
                          {item.game.price === 0
                            ? "Free"
                            : `$${(item.game.price * item.quantity).toFixed(2)}`}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.game.id)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-serif text-xl font-bold text-foreground">
                ${total.toFixed(2)}
              </span>
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Checkout
            </Button>
            <button
              onClick={clearCart}
              className="mt-3 w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
