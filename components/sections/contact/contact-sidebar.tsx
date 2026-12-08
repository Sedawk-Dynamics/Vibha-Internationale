import { CheckCircle2, MapPin, Phone } from "lucide-react"
import { LinkButton } from "@/components/common/link-button"
import { site, primaryPhone } from "@/lib/site"

const reasons = [
  "ISO-certified quality standards",
  "Global export expertise",
  "Dedicated technical support",
  "Reliable on-time delivery",
]

/** Right-hand column of the Contact page: why choose us, map + directions, call box. */
export function ContactSidebar() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-foreground">Why Choose Vibha?</h3>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {reasons.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-vibha-green" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="h-80 overflow-hidden rounded-2xl border border-border shadow-xl">
        <iframe
          src={site.address.mapEmbed}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          title="Vibha Internationale location"
        />
      </div>

      <LinkButton href={site.address.directions} className="w-full rounded-xl">
        <MapPin className="mr-2 h-5 w-5" />
        Get Directions
      </LinkButton>

      <div className="rounded-2xl bg-linear-to-br from-vibha-teal to-vibha-purple p-6 text-white shadow-lg">
        <h3 className="mb-2 text-lg font-bold">Speak with Our Team</h3>
        <p className="mb-4 text-sm text-white/90">
          Call us directly for immediate assistance with product selection or bulk inquiries.
        </p>
        <LinkButton href={`tel:${primaryPhone.tel}`} variant="light" size="default" className="w-full rounded-xl">
          <Phone className="mr-2 h-5 w-5" />
          Call Now
        </LinkButton>
      </div>
    </div>
  )
}
