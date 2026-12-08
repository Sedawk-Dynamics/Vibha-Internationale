import type React from "react"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"

interface CtaSectionProps {
  title: string
  description?: string
  /** Buttons — usually <LinkButton variant="light" /> and <LinkButton variant="outline-light" /> */
  children?: React.ReactNode
}

/** Brand-gradient call-to-action band used at the bottom of pages. */
export function CtaSection({ title, description, children }: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-vibha-teal to-vibha-purple text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      </div>

      <RevealStagger staggerChildren={0.12} className="relative container mx-auto px-4 py-16 md:py-20 text-center">
        <RevealItem>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">{title}</h2>
        </RevealItem>
        {description && (
          <RevealItem>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto text-pretty">{description}</p>
          </RevealItem>
        )}
        {children && (
          <RevealItem>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">{children}</div>
          </RevealItem>
        )}
      </RevealStagger>
    </section>
  )
}
