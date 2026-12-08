import type { Metadata } from "next"
import { PageBanner } from "@/components/common/page-banner"
import { Section, SectionHeader } from "@/components/common/section"
import { CtaSection } from "@/components/common/cta-section"
import { LinkButton } from "@/components/common/link-button"
import { VideoGallery } from "@/components/sections/videos/video-gallery"

export const metadata: Metadata = {
  title: "Videos",
  description: "Brazing product demonstrations, tutorials and techniques from Vibha Internationale.",
}

export default function VideosPage() {
  return (
    <>
      <PageBanner
        title="Educational Videos"
        subtitle="Product demonstrations, tutorials, and brazing techniques"
        image="/industrial-brazing-equipment-metallic-surfaces.jpg"
        crumbs={[{ label: "Videos" }]}
      />

      <Section>
        <SectionHeader
          title="Watch & Learn"
          subtitle="Explore our collection of educational videos covering brazing techniques, product applications, and industry best practices."
        />
        <VideoGallery />
      </Section>

      <CtaSection
        title="More Videos Coming Soon"
        description="We're continuously creating new content. Need a demonstration of a specific product? Ask our team."
      >
        <LinkButton href="/contact" variant="light">
          Contact Us
        </LinkButton>
      </CtaSection>
    </>
  )
}
