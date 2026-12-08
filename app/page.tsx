import Image from "next/image"
import { ShieldCheck, Wrench, Globe } from "lucide-react"
import { LandingHero } from "@/components/sections/landing/landing-hero"
import { Section, SectionHeader } from "@/components/common/section"
import { FeatureCard } from "@/components/common/feature-card"
import { CtaSection } from "@/components/common/cta-section"
import { LinkButton } from "@/components/common/link-button"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    text: "High-performance brazing alloys engineered for strength, precision, and longevity.",
  },
  {
    icon: Wrench,
    title: "Technical Expertise",
    text: "Backed by industry knowledge to deliver reliable brazing solutions for every application.",
  },
  {
    icon: Globe,
    title: "Global Trust",
    text: "Trusted by industries worldwide for consistent quality and performance.",
  },
]

const applications = [
  { src: "/industrial-manufacturing-facility-modern.jpg", alt: "Modern manufacturing facility" },
  { src: "/industrial-brazing-process-close-up.jpg", alt: "Brazing process close-up" },
  { src: "/copper-brazing-process-industrial.jpg", alt: "Industrial copper brazing" },
  { src: "/aluminum-heat-exchanger-assembly.jpg", alt: "Aluminium heat exchanger assembly" },
]

export default function LandingPage() {
  return (
    <>
      <LandingHero />

      <Section tone="muted">
        <RevealStagger staggerChildren={0.15} className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <RevealItem key={f.title}>
              <FeatureCard icon={f.icon} title={f.title} color="purple">
                {f.text}
              </FeatureCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </Section>

      <Section containerClassName="max-w-6xl">
        <SectionHeader title="Industrial Applications" />
        <RevealStagger staggerChildren={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {applications.map((img) => (
            <RevealItem key={img.src}>
              <div className="group overflow-hidden rounded-2xl shadow-md">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={300}
                  height={300}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </Section>

      <CtaSection
        title="Let’s Build Stronger Connections"
        description="Discover advanced brazing solutions tailored for your industry."
      >
        <LinkButton href="/contact" variant="light">
          Contact Us
        </LinkButton>
      </CtaSection>
    </>
  )
}
