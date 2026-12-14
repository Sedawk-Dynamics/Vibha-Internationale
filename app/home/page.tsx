import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { HomeHero } from "@/components/sections/home/home-hero"
import { AboutPreview } from "@/components/sections/home/about-preview"
import { BestSellers } from "@/components/sections/home/best-sellers"
import { CtaSection } from "@/components/common/cta-section"
import { LinkButton } from "@/components/common/link-button"
import { primaryPhone } from "@/lib/site"

export const metadata: Metadata = { title: "Home" }

export default function HomePage() {
  return (
    <>
      <Link href="/products" aria-label="Explore our products" className="block bg-[#0b1a3a]">
        <Image
          src="/home-cover.webp"
          alt="Vibha Internationale — Advanced brazing solutions for industry: flux powders, flux pastes, aluminium and copper brazing rods, aluminium brazing wires and flux rings"
          width={1983}
          height={793}
          priority
          sizes="100vw"
          className="mx-auto h-auto w-full max-w-[1983px]"
        />
      </Link>
      <HomeHero />
      <AboutPreview />
      <BestSellers />
      <CtaSection
        title="Request a Quote Today"
        description="Do you have questions about our products? We are here to help your company. Send us an email or call us, and we'll get in touch shortly."
      >
        <LinkButton href="/contact" variant="light">
          Contact Us Now
        </LinkButton>
        <LinkButton href={`tel:${primaryPhone.tel}`} variant="outline-light">
          Call: {primaryPhone.label}
        </LinkButton>
      </CtaSection>
    </>
  )
}
