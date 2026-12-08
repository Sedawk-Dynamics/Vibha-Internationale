import type React from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type BrandColor = "teal" | "purple" | "orange" | "green"

const iconStyles: Record<BrandColor, string> = {
  teal: "bg-vibha-teal/10 text-vibha-teal",
  purple: "bg-vibha-purple/10 text-vibha-purple",
  orange: "bg-vibha-orange/10 text-vibha-orange",
  green: "bg-vibha-green/10 text-vibha-green",
}

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  children: React.ReactNode
  color?: BrandColor
  align?: "center" | "left"
  className?: string
}

/** Icon + title + text card. Used for features, values and contact details. */
export function FeatureCard({ icon: Icon, title, children, color = "teal", align = "center", className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group h-full rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm",
        "transition-all duration-300 hover:-translate-y-1 hover:border-vibha-teal/50 hover:shadow-lg",
        align === "center" && "text-center",
        className,
      )}
    >
      <div
        className={cn(
          "mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
          align === "center" && "mx-auto",
          iconStyles[color],
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-foreground">{title}</h3>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  )
}
