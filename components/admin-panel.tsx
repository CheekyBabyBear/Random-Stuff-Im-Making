"use client"

import { useState } from "react"
import { useGames } from "@/lib/game-context"
import { categories } from "@/lib/games"
import type { Game } from "@/lib/games"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Lock, X, Save, Pencil, ChevronDown, ChevronUp, Star, ImageIcon, Plus } from "lucide-react"

const ADMIN_PASSWORD = "0514132"

const themeOptions = [
  "Space Exploration",
  "Medieval Fantasy",
  "Cyberpunk",
  "Psychological Horror",
  "Street Racing",
  "High Fantasy",
  "Post-Apocalyptic",
  "Stealth",
  "Sci-Fi",
  "Military",
  "Survival",
  "Puzzle",
]

export function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthed, setIsAuthed] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setIsAuthed(true)
      setError("")
    } else {
      setError("Incorrect password")
    }
  }

  function handleClose() {
    setIsOpen(false)
    setIsAuthed(false)
    setPassword("")
    setError("")
  }

  if (!isOpen) {
    return (
      <div className="flex justify-center py-6">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
        >
          <Lock className="h-3 w-3" />
          Developer Access
        </button>
      </div>
    )
  }

  if (!isAuthed) {
    return (
      <div className="border-t border-border bg-card">
        <div className="mx-auto max-w-md px-4 py-12">
          <div className="flex flex-col items-center gap-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-serif text-lg font-bold text-foreground">
                Developer Access
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter the developer password to continue
              </p>
            </div>
            <div className="flex w-full gap-2">
              <Input
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="bg-secondary text-foreground placeholder:text-muted-foreground"
              />
              <Button
                onClick={handleLogin}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Unlock
              </Button>
            </div>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="border-t border-primary/30 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Pencil className="h-4 w-4 text-primary" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Game Manager
            </h2>
            <Badge className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              Developer
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close admin panel</span>
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          <GameEditorList />
        </div>
      </div>
    </div>
  )
}

function GameEditorList() {
  const { games } = useGames()

  return (
    <>
      {games.map((game) => (
        <GameEditor key={game.id} game={game} />
      ))}
    </>
  )
}

function GameEditor({ game }: { game: Game }) {
  const { updateGame } = useGames()
  const [expanded, setExpanded] = useState(false)
  const [draft, setDraft] = useState({
    title: game.title,
    description: game.description,
    tags: [...game.tags],
    theme: game.theme,
    price: game.price.toString(),
    originalPrice: game.originalPrice?.toString() ?? "",
    featured: game.featured ?? false,
    image: game.image,
  })
  const [saved, setSaved] = useState(false)

  function handleSave() {
    const price = parseFloat(draft.price)
    const originalPrice = draft.originalPrice
      ? parseFloat(draft.originalPrice)
      : undefined

    if (isNaN(price) || price < 0) return

    updateGame(game.id, {
      title: draft.title,
      description: draft.description,
      tags: draft.tags.length > 0 ? draft.tags : ["Action"],
      theme: draft.theme,
      price,
      originalPrice:
        originalPrice && !isNaN(originalPrice) && originalPrice > price
          ? originalPrice
          : undefined,
      featured: draft.featured,
      image: draft.image,
    })

    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const hasDiscount =
    draft.originalPrice &&
    parseFloat(draft.originalPrice) > parseFloat(draft.price)
  const discountPercent = hasDiscount
    ? Math.round(
        ((parseFloat(draft.originalPrice) - parseFloat(draft.price)) /
          parseFloat(draft.originalPrice)) *
          100
      )
    : 0

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-secondary/30 transition-colors hover:border-border">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-5 py-4"
      >
        <div className="flex items-center gap-4">
          <div
            className="h-10 w-10 rounded bg-cover bg-center"
            style={{ backgroundImage: `url(${game.image})` }}
          />
          <div className="text-left">
            <p className="font-serif text-sm font-semibold text-foreground">
              {game.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {game.tags.join(", ")} / {game.theme}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground">
            {game.price === 0 ? "Free" : `$${game.price.toFixed(2)}`}
          </span>
          {game.featured && (
            <Badge className="bg-primary/20 text-primary border-primary/30 text-xs hover:bg-primary/20">
              <Star className="mr-1 h-3 w-3" />
              Featured
            </Badge>
          )}
          {hasDiscount && (
            <Badge variant="secondary" className="bg-destructive/10 text-destructive text-xs">
              -{discountPercent}%
            </Badge>
          )}
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border px-5 py-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Game Name
              </label>
              <Input
                value={draft.title}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, title: e.target.value }))
                }
                className="bg-secondary text-foreground"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => {
                    const isActive = draft.tags.includes(c)
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() =>
                          setDraft((d) => ({
                            ...d,
                            tags: isActive
                              ? d.tags.filter((t) => t !== c)
                              : [...d.tags, c],
                          }))
                        }
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isActive
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-input bg-secondary text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isActive ? (
                          <X className="h-3 w-3" />
                        ) : (
                          <Plus className="h-3 w-3" />
                        )}
                        {c}
                      </button>
                    )
                  })}
              </div>
              {draft.tags.length === 0 && (
                <p className="text-xs text-destructive">Select at least one tag</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Description
              </label>
              <textarea
                value={draft.description}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, description: e.target.value }))
                }
                rows={3}
                className="rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Theme
              </label>
              <select
                value={draft.theme}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, theme: e.target.value }))
                }
                className="h-9 rounded-md border border-input bg-secondary px-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-ring"
              >
                {themeOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Featured
              </label>
              <button
                type="button"
                onClick={() =>
                  setDraft((d) => ({ ...d, featured: !d.featured }))
                }
                className={`flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors ${
                  draft.featured
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-input bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                <Star
                  className={`h-4 w-4 ${draft.featured ? "fill-primary" : ""}`}
                />
                {draft.featured ? "Featured" : "Not Featured"}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <ImageIcon className="h-3.5 w-3.5" />
                  Image URL
                </span>
              </label>
              <div className="flex gap-3">
                <Input
                  value={draft.image}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, image: e.target.value }))
                  }
                  placeholder="/images/game-1.jpg or https://..."
                  className="flex-1 bg-secondary text-foreground placeholder:text-muted-foreground"
                />
                {draft.image && (
                  <div
                    className="h-9 w-16 flex-shrink-0 rounded-md border border-border bg-cover bg-center"
                    style={{ backgroundImage: `url(${draft.image})` }}
                  />
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Use a local path (e.g. /images/game-1.jpg) or an external URL
              </p>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-1 flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Price ($)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={draft.price}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, price: e.target.value }))
                  }
                  className="bg-secondary text-foreground"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Original Price ($)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Leave empty for no discount"
                  value={draft.originalPrice}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      originalPrice: e.target.value,
                    }))
                  }
                  className="bg-secondary text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {hasDiscount && (
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground">
                  Discount:{" "}
                  <span className="font-semibold text-primary">
                    {discountPercent}% off
                  </span>{" "}
                  (was ${parseFloat(draft.originalPrice).toFixed(2)}, now $
                  {parseFloat(draft.price).toFixed(2)})
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-end gap-3">
            {saved && (
              <span className="text-sm font-medium text-primary">
                Changes saved
              </span>
            )}
            <Button
              onClick={handleSave}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
