import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { Section } from "@/components/common/section"
import { Reveal } from "@/components/motion/reveal"

const highlights = [
  { title: "Quality Assured", desc: "ISO certified products" },
  { title: "Expert Team", desc: "Industry professionals" },
  { title: "Global Reach", desc: "Export worldwide" },
  { title: "Innovation", desc: "Latest technology" },
]

export function CompanyOverview() {
  return (
    <Section>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Reveal className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-vibha-teal">About Us</span>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-balance text-foreground">
            Premier Supplier of Industrial Brazing Materials
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Vibha Internationale has been established with the primary aim of delivering industrial brazing equipment
            sourced from the top most market leaders who believe in delivering top-class quality products at the best
            price.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Our ultimate aim is to give optimum satisfaction to our clients in addition to developing trustworthy,
            long-standing relationships. We provide one-stop access for all brazing requirements in aluminum, copper
            &amp; silver brazing filler metals and their fluxes. We also provide all types of industrial cleaning
            chemicals.
          </p>
          <ul className="grid grid-cols-2 gap-4 pt-2">
            {highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-vibha-teal mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-foreground">{item.title}</div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="group relative h-80 md:h-125 overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/industrial-brazing-process-close-up.jpg"
              alt="Our manufacturing process"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
