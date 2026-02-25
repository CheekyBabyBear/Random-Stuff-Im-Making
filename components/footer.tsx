"use client"

import { useState } from "react"
import Link from "next/link"
import { Gamepad2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToastNotification } from "@/lib/toast-context"

export function Footer() {
  const [email, setEmail] = useState("")
  const { showToast } = useToastNotification()

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    showToast(`Subscribed with ${email}`)
    setEmail("")
  }

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Gamepad2 className="h-7 w-7 text-primary" />
              <span className="font-serif text-xl font-bold text-foreground">
                NEXUS
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Your premium destination for the latest and greatest games. From
              AAA blockbusters to indie gems.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Store
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {["New Releases", "Top Sellers", "Deals", "Free to Play", "Early Access"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={item === "Deals" ? "#deals" : "#browse"}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Support
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {["Help Center", "Refund Policy", "Community", "Contact Us", "FAQ"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
              Stay Updated
            </h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Get the latest deals and releases in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-secondary text-foreground placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Join
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 NEXUS. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
