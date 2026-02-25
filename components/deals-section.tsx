"use client"

import { Flame, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToastNotification } from "@/lib/toast-context"

export function DealsSection() {
  const { showToast } = useToastNotification()

  return (
    <section
      id="deals"
      className="border-y border-border bg-secondary/30"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
            <Flame className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Limited Time Offer
            </span>
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Weekly Mega Deals</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground">
            Save up to 70% on select titles. Deals refresh every Monday.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <DealCard
            icon={<Zap className="h-6 w-6 text-primary" />}
            title="Flash Sales"
            description="24-hour deals on trending titles. New drops every day."
            cta="See Flash Deals"
            onClick={() => {
              document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })
              showToast("Browsing flash deals")
            }}
          />
          <DealCard
            icon={<Clock className="h-6 w-6 text-primary" />}
            title="Weekend Bundles"
            description="Grab curated bundles at a fraction of the retail price."
            cta="View Bundles"
            onClick={() => {
              document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })
              showToast("Browsing weekend bundles")
            }}
          />
          <DealCard
            icon={<Flame className="h-6 w-6 text-primary" />}
            title="Clearance"
            description="Up to 70% off on classic titles and hidden gems."
            cta="Browse Clearance"
            onClick={() => {
              document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" })
              showToast("Browsing clearance deals")
            }}
          />
        </div>
      </div>
    </section>
  )
}

function DealCard({
  icon,
  title,
  description,
  cta,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  description: string
  cta: string
  onClick: () => void
}) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-bold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      <Button
        variant="outline"
        className="mt-auto border-border text-foreground hover:bg-secondary"
        onClick={onClick}
      >
        {cta}
      </Button>
    </div>
  )
}
