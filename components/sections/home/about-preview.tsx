import Image from "next/image"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { Section } from "@/components/common/section"
import { LinkButton } from "@/components/common/link-button"
import { Reveal } from "@/components/motion/reveal"

const points = ["ISO Certified", "Export Ready", "Patented Technology"]

/** Short "About Us" teaser on the home page, linking to /about. */
export function AboutPreview() {
  return (
    <Section tone="muted">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Reveal className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-vibha-teal">About Us</span>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance text-foreground">
            Committed to Superior Quality &amp; Results
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Vibha Internationale has been established with the primary aim of delivering industrial brazing equipment
            sourced from the top market leaders who believe in delivering top-class quality products at the best price.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Our ultimate aim is to give optimum satisfaction to our clients in addition to developing trustworthy,
            long-standing relationships. We provide one-stop access to all brazing requirements in aluminum, copper
            &amp; silver brazing filler metals and their fluxes.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {points.map((label) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle2 className="h-5 w-5 text-vibha-green" />
                {label}
              </li>
            ))}
          </ul>
          <LinkButton href="/about">
            Learn More About Us
            <ChevronRight className="ml-1 h-5 w-5" />
          </LinkButton>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="group relative h-80 md:h-125 overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/industrial-manufacturing-facility-modern.jpg"
              alt="Vibha Internationale facility"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
