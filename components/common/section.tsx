import type React from "react"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface SectionProps {
  children: React.ReactNode
  /** "muted" gives the soft alternate background used to separate sections. */
  tone?: "default" | "muted"
  className?: string
  containerClassName?: string
  id?: string
}

/** Standard page section: consistent vertical spacing and container width. */
export function Section({ children, tone = "default", className, containerClassName, id }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-20", tone === "muted" && "bg-muted/40", className)}>
      <div className={cn("container mx-auto px-4", containerClassName)}>{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  /** Small label above the title, e.g. "About Us" */
  eyebrow?: string
  align?: "center" | "left"
  className?: string
}

/** Standard section heading — the same size and spacing on every page. */
export function SectionHeader({ title, subtitle, eyebrow, align = "center", className }: SectionHeaderProps) {
  const centered = align === "center"
  return (
    <Reveal className={cn(centered && "text-center max-w-3xl mx-auto", "mb-12", className)}>
      {eyebrow && (
        <span className="inline-block mb-3 text-xs font-bold uppercase tracking-widest text-vibha-teal">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance text-foreground">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted-foreground text-pretty">{subtitle}</p>}
    </Reveal>
  )
}
