import { Target, Eye } from "lucide-react"
import { Section } from "@/components/common/section"
import { FeatureCard } from "@/components/common/feature-card"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"

export function MissionVision() {
  return (
    <Section tone="muted">
      <RevealStagger staggerChildren={0.15} className="grid md:grid-cols-2 gap-6">
        <RevealItem>
          <FeatureCard icon={Target} title="Our Mission" color="purple" align="left">
            <p className="text-base">
              To deliver optimum products and services to our clients by sourcing from the world&apos;s best
              manufacturers, ensuring top-class quality at competitive prices. We strive to build trustworthy,
              long-standing relationships with our customers through excellence in every aspect of our business.
            </p>
          </FeatureCard>
        </RevealItem>
        <RevealItem>
          <FeatureCard icon={Eye} title="Our Vision" color="teal" align="left">
            <p className="text-base">
              To be recognized as one of the premier suppliers of top-class brazing materials in India and globally. We
              envision becoming the first choice for industries seeking reliable, innovative, and eco-friendly brazing
              solutions that drive their success.
            </p>
          </FeatureCard>
        </RevealItem>
      </RevealStagger>
    </Section>
  )
}
