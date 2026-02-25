"use client"

import { useState } from "react"
import { X, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function SignInModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [tab, setTab] = useState<"signin" | "signup">("signin")

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-card p-8 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-serif text-xl font-bold text-foreground">
              {tab === "signin" ? "Welcome Back" : "Create Account"}
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <div className="mt-6 flex rounded-lg bg-secondary p-1">
          <button
            onClick={() => setTab("signin")}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
              tab === "signin"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab("signup")}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
              tab === "signup"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            onClose()
          }}
          className="mt-6 flex flex-col gap-4"
        >
          {tab === "signup" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Username
              </label>
              <Input
                type="text"
                placeholder="Your username"
                className="bg-secondary text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Email
            </label>
            <Input
              type="email"
              placeholder="you@email.com"
              className="bg-secondary text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Password
            </label>
            <Input
              type="password"
              placeholder="Enter password"
              className="bg-secondary text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <Button
            type="submit"
            className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {tab === "signin" ? "Sign In" : "Create Account"}
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {tab === "signin"
            ? "Demo only - no real authentication"
            : "Demo only - no real account created"}
        </p>
      </div>
    </>
  )
}
