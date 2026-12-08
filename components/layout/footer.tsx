import Link from "next/link"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { EmailLink } from "@/components/common/email-link"
import { site, mainNav, productCategories } from "@/lib/site"

const quickLinks = [
  ...mainNav.filter((item) => item !== "products" && !item.external),
  { href: "/products", label: "Products" },
] as { href: string; label: string }[]

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div className="space-y-4">
            <Logo width={220} height={66} imageClassName="h-16 w-auto" />
            <p className="text-sm leading-relaxed text-muted-foreground">{site.description}</p>
          </div>

          <FooterColumn title="Quick Links">
            {quickLinks.map((link) => (
              <FooterLink key={link.href} href={link.href} label={link.label} />
            ))}
          </FooterColumn>

          <FooterColumn title="Our Products">
            {productCategories.map((p) => (
              <FooterLink key={p.href} href={p.href} label={p.title} />
            ))}
          </FooterColumn>

          <FooterColumn title="Contact Details">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5 text-vibha-teal shrink-0" />
              <span>{site.address.lines.join(", ")}</span>
            </li>
            {site.phones.map((phone) => (
              <li key={phone.tel} className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-vibha-teal shrink-0" />
                <a href={`tel:${phone.tel}`} className="hover:text-vibha-teal transition-colors">
                  {phone.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-vibha-teal shrink-0" />
              <EmailLink className="hover:text-vibha-teal transition-colors break-all" />
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-5 w-5 mt-0.5 text-vibha-teal shrink-0" />
              <span>
                {site.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
          </FooterColumn>
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-4 text-foreground">{title}</h3>
      <ul className="space-y-3 text-sm text-muted-foreground">{children}</ul>
    </div>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="hover:text-vibha-teal transition-colors">
        {label}
      </Link>
    </li>
  )
}
