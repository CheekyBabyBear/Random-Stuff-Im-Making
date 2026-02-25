"use client"

import { useState } from "react"
import Link from "next/link"
import { Gamepad2, Search, ShoppingCart, Heart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useGames } from "@/lib/game-context"
import { SignInModal } from "@/components/sign-in-modal"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [signInOpen, setSignInOpen] = useState(false)
  const { setIsOpen: openCart, itemCount } = useCart()
  const { setIsOpen: openWishlist, items: wishlistItems } = useWishlist()
  const { games } = useGames()

  const searchResults =
    searchQuery.length >= 2
      ? games.filter(
          (g) =>
            g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            g.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      : []

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-primary" />
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">
              NEXUS
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="#browse"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Store
            </Link>
            <Link
              href="#browse"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Browse
            </Link>
            <Link
              href="#deals"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Deals
            </Link>
            <Link
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Community
            </Link>
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            {searchOpen ? (
              <div className="relative flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-56 bg-secondary text-foreground placeholder:text-muted-foreground"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setSearchOpen(false)
                    setSearchQuery("")
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Close search</span>
                </Button>
                {/* Search dropdown */}
                {searchQuery.length >= 2 && (
                  <div className="absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-lg border border-border bg-card shadow-xl">
                    {searchResults.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-muted-foreground">
                        No games found
                      </p>
                    ) : (
                      searchResults.map((game) => (
                        <button
                          key={game.id}
                          onClick={() => {
                            setSearchOpen(false)
                            setSearchQuery("")
                            document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })
                          }}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary"
                        >
                          <div
                            className="h-10 w-8 rounded bg-cover bg-center"
                            style={{ backgroundImage: `url(${game.image})` }}
                          />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {game.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {game.tags.join(", ")} - {game.price === 0 ? "Free" : `$${game.price.toFixed(2)}`}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Search className="h-4 w-4" />
                <span className="sr-only">Open search</span>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => openWishlist(true)}
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Heart className="h-4 w-4" />
              {wishlistItems.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {wishlistItems.length}
                </span>
              )}
              <span className="sr-only">Wishlist</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => openCart(true)}
              className="relative text-muted-foreground hover:text-foreground"
            >
              <ShoppingCart className="h-4 w-4" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Button>

            <Button
              onClick={() => setSignInOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Sign In
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 py-6 md:hidden">
            <div className="flex flex-col gap-4">
              <Input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-secondary text-foreground placeholder:text-muted-foreground"
              />
              {searchQuery.length >= 2 && searchResults.length > 0 && (
                <div className="flex flex-col gap-1 rounded-lg border border-border bg-card p-2">
                  {searchResults.map((game) => (
                    <button
                      key={game.id}
                      onClick={() => {
                        setMobileOpen(false)
                        setSearchQuery("")
                        document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="flex items-center gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-secondary"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {game.title}
                      </p>
                    </button>
                  ))}
                </div>
              )}
              <Link
                href="#browse"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Store
              </Link>
              <Link
                href="#browse"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Browse
              </Link>
              <Link
                href="#deals"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Deals
              </Link>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Community
              </Link>
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 border-border text-foreground"
                  onClick={() => {
                    setMobileOpen(false)
                    openWishlist(true)
                  }}
                >
                  <Heart className="mr-2 h-4 w-4" />
                  Wishlist
                  {wishlistItems.length > 0 && ` (${wishlistItems.length})`}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-border text-foreground"
                  onClick={() => {
                    setMobileOpen(false)
                    openCart(true)
                  }}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Cart
                  {itemCount > 0 && ` (${itemCount})`}
                </Button>
              </div>
              <Button
                onClick={() => {
                  setMobileOpen(false)
                  setSignInOpen(true)
                }}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Sign In
              </Button>
            </div>
          </div>
        )}
      </header>
      <SignInModal isOpen={signInOpen} onClose={() => setSignInOpen(false)} />
    </>
  )
}
