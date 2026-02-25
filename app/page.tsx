"use client"

import { GameProvider } from "@/lib/game-context"
import { CartProvider } from "@/lib/cart-context"
import { WishlistProvider } from "@/lib/wishlist-context"
import { ToastProvider } from "@/lib/toast-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedGames } from "@/components/featured-games"
import { GameGrid } from "@/components/game-grid"
import { DealsSection } from "@/components/deals-section"
import { Footer } from "@/components/footer"
import { AdminPanel } from "@/components/admin-panel"
import { CartDrawer } from "@/components/cart-drawer"
import { WishlistDrawer } from "@/components/wishlist-drawer"

export default function Home() {
  return (
    <GameProvider>
      <CartProvider>
        <WishlistProvider>
          <ToastProvider>
            <main className="min-h-screen bg-background text-foreground">
              <Navbar />
              <HeroSection />
              <FeaturedGames />
              <GameGrid />
              <DealsSection />
              <Footer />
              <AdminPanel />
            </main>
            <CartDrawer />
            <WishlistDrawer />
          </ToastProvider>
        </WishlistProvider>
      </CartProvider>
    </GameProvider>
  )
}
