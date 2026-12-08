import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { Section } from "@/components/common/section"
import { FeatureCard } from "@/components/common/feature-card"
import { EmailLink } from "@/components/common/email-link"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"
import { site } from "@/lib/site"

/** Four cards at the top of the Contact page: phone, email, location, hours. */
export function ContactInfo() {
  return (
    <Section tone="muted" className="py-12 md:py-16">
      <RevealStagger staggerChildren={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <RevealItem>
          <FeatureCard icon={Phone} title="Phone">
            {site.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="block font-medium text-foreground/80 hover:text-vibha-teal transition-colors"
              >
                {phone.label}
              </a>
            ))}
          </FeatureCard>
        </RevealItem>
        <RevealItem>
          <FeatureCard icon={Mail} title="Email">
            <EmailLink className="block font-medium text-foreground/80 hover:text-vibha-teal transition-colors break-all" />
          </FeatureCard>
        </RevealItem>
        <RevealItem>
          <FeatureCard icon={MapPin} title="Location">
            {site.address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </FeatureCard>
        </RevealItem>
        <RevealItem>
          <FeatureCard icon={Clock} title="Working Hours">
            {site.hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </FeatureCard>
        </RevealItem>
      </RevealStagger>
    </Section>
  )
}
