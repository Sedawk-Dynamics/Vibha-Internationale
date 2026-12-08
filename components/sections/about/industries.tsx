import { Car, Wind, Snowflake, Shield, Hammer, Plane, Zap, Fan } from "lucide-react"
import { Section, SectionHeader } from "@/components/common/section"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"

const industries = [
  { name: "Automobile", icon: Car },
  { name: "Air Conditioning", icon: Wind },
  { name: "Refrigeration", icon: Snowflake },
  { name: "Defense", icon: Shield },
  { name: "Heavy Engineering", icon: Hammer },
  { name: "Radiator Industries", icon: Fan },
  { name: "Manufacturing", icon: Zap },
  { name: "Aerospace", icon: Plane },
]

export function Industries() {
  return (
    <Section tone="muted">
      <SectionHeader title="Industries We Serve" subtitle="Trusted by leading companies across multiple sectors" />
      <RevealStagger staggerChildren={0.06} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {industries.map(({ name, icon: Icon }) => (
          <RevealItem key={name}>
            <div className="group flex h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-vibha-teal hover:bg-vibha-teal hover:shadow-lg">
              <Icon className="h-8 w-8 text-vibha-teal transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
              <p className="font-semibold text-foreground transition-colors group-hover:text-white">{name}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  )
}
