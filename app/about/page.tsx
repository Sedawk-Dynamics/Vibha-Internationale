import type { Metadata } from "next"
import { Award, Users, TrendingUp, Globe, ChevronRight } from "lucide-react"
import { PageBanner } from "@/components/common/page-banner"
import { Section, SectionHeader } from "@/components/common/section"
import { FeatureCard, type BrandColor } from "@/components/common/feature-card"
import { CtaSection } from "@/components/common/cta-section"
import { LinkButton } from "@/components/common/link-button"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"
import { CompanyOverview } from "@/components/sections/about/company-overview"
import { MissionVision } from "@/components/sections/about/mission-vision"
import { Industries } from "@/components/sections/about/industries"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Vibha Internationale — premier supplier of industrial brazing materials in India.",
}

const coreValues: { icon: typeof Award; title: string; desc: string; color: BrandColor }[] = [
  { icon: Award, title: "Quality Excellence", desc: "Uncompromising commitment to delivering superior quality products", color: "purple" },
  { icon: Users, title: "Customer Focus", desc: "Building long-lasting relationships through exceptional service", color: "teal" },
  { icon: TrendingUp, title: "Innovation", desc: "Embracing latest technology to stay ahead of industry trends", color: "orange" },
  { icon: Globe, title: "Integrity", desc: "Operating with transparency and honesty in all dealings", color: "green" },
]

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="Building Excellence in Industrial Brazing"
        subtitle="Committed to delivering world-class brazing solutions with innovation, quality, and unwavering customer focus."
        image="/industrial-manufacturing-facility-modern.jpg"
        crumbs={[{ label: "About Us" }]}
      />

      <CompanyOverview />
      <MissionVision />

      <Section>
        <SectionHeader title="Our Core Values" subtitle="The principles that guide everything we do" />
        <RevealStagger staggerChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((v) => (
            <RevealItem key={v.title}>
              <FeatureCard icon={v.icon} title={v.title} color={v.color}>
                {v.desc}
              </FeatureCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </Section>

      <Industries />

      <CtaSection
        title="Ready to Partner with Us?"
        description="Join hundreds of satisfied customers who trust Vibha Internationale for their brazing needs"
      >
        <LinkButton href="/contact" variant="light">
          Contact Us
          <ChevronRight className="ml-1 h-5 w-5" />
        </LinkButton>
        <LinkButton href="/products" variant="outline-light">
          View Products
        </LinkButton>
      </CtaSection>
    </>
  )
}
