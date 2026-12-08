import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Variant = "primary" | "accent" | "outline" | "light" | "outline-light"

const variants: Record<Variant, string> = {
  /** Teal brand button — default call to action */
  primary: "bg-vibha-teal text-white hover:bg-vibha-teal/90",
  /** Orange — the strongest action on a page (hero, shop) */
  accent: "bg-vibha-orange text-white hover:bg-vibha-orange/90 shadow-lg shadow-vibha-orange/25",
  /** Teal outline on light backgrounds */
  outline: "border-2 border-vibha-teal bg-transparent text-vibha-teal hover:bg-vibha-teal hover:text-white",
  /** White button on coloured / photo backgrounds */
  light: "bg-white text-vibha-teal hover:bg-white/90",
  /** White outline on coloured / photo backgrounds */
  "outline-light": "border-2 border-white bg-transparent text-white hover:bg-white hover:text-vibha-teal",
}

/** Class names for a brand button — use on a <Button> that is not a plain link (dialog trigger, email). */
export function linkButtonClasses(variant: Variant = "primary", size: "default" | "lg" = "lg", className?: string) {
  return cn(
    "rounded-full font-semibold transition-all duration-300 hover:scale-[1.03]",
    size === "lg" && "h-12 px-8 text-base",
    variants[variant],
    className,
  )
}

interface LinkButtonProps {
  href: string
  children: React.ReactNode
  variant?: Variant
  size?: "default" | "lg"
  className?: string
}

/**
 * A button that navigates. Internal paths use Next.js <Link>; http(s), tel: and
 * mailto: links use a plain anchor (external sites open in a new tab).
 */
export function LinkButton({ href, children, variant = "primary", size = "lg", className }: LinkButtonProps) {
  const isInternal = href.startsWith("/") || href.startsWith("#")
  const isExternalSite = href.startsWith("http")
  const classes = linkButtonClasses(variant, size, className)

  return (
    <Button asChild size={size} className={classes}>
      {isInternal ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href} {...(isExternalSite ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      )}
    </Button>
  )
}
