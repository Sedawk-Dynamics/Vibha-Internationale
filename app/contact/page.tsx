import type { Metadata } from "next"
import { Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageBanner } from "@/components/common/page-banner"
import { Section } from "@/components/common/section"
import { CtaSection } from "@/components/common/cta-section"
import { LinkButton, linkButtonClasses } from "@/components/common/link-button"
import { EmailLink } from "@/components/common/email-link"
import { Reveal } from "@/components/motion/reveal"
import { ContactInfo } from "@/components/sections/contact/contact-info"
import { ContactForm } from "@/components/sections/contact/contact-form"
import { ContactSidebar } from "@/components/sections/contact/contact-sidebar"
import { primaryPhone } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Vibha Internationale for brazing materials, technical support, quotes and bulk orders.",
}

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Get in Touch with Vibha Internationale"
        subtitle="Questions about our products? Need technical support? Interested in bulk orders? Contact our team today."
        image="/contact-business-handshake.jpg"
        crumbs={[{ label: "Contact Us" }]}
      />

      <ContactInfo />

      <Section>
        <div className="grid lg:grid-cols-3 gap-10 items-start">
          <Reveal className="lg:col-span-2">
            <ContactForm />
          </Reveal>
          <Reveal delay={0.15} className="lg:sticky lg:top-32">
            <ContactSidebar />
          </Reveal>
        </div>
      </Section>

      <CtaSection
        title="Still Have Questions?"
        description="Our expert team is ready to help. Whether you need product information, technical support, or have a unique requirement, reach out to us anytime."
      >
        <LinkButton href={`tel:${primaryPhone.tel}`} variant="light">
          <Phone className="mr-2 h-5 w-5" />
          Call Us
        </LinkButton>
        <Button
          asChild
          size="lg"
          className={linkButtonClasses("outline-light")}
        >
          <EmailLink>
            <Mail className="mr-2 h-5 w-5" />
            Send Email
          </EmailLink>
        </Button>
      </CtaSection>
    </>
  )
}
