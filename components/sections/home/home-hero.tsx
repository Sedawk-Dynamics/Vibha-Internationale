import Image from "next/image"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LinkButton, linkButtonClasses } from "@/components/common/link-button"
import { RequestQuoteDialog } from "@/components/common/request-quote-dialog"
import { RevealStagger, RevealItem } from "@/components/motion/reveal"

const trustBadges = ["ISO Certified", "Export Ready", "250+ Happy Clients"]

export function HomeHero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 animate-kenburns">
        <Image src="/industrial-brazing-process-close-up.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-vibha-purple/60 via-vibha-teal/40 to-vibha-orange/30" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/10" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <RevealStagger
          immediate
          delayChildren={0.15}
          staggerChildren={0.12}
          className="max-w-4xl mx-auto text-center text-white space-y-7"
        >
          <RevealItem>
            <span className="inline-block rounded-full bg-vibha-teal px-5 py-1.5 text-sm font-semibold shadow-lg">
              Excellence in Industrial Brazing Since 2008
            </span>
          </RevealItem>
          <RevealItem>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)]">
              Building Excellence in Industrial Brazing
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto text-pretty">
              Trusted by leading manufacturers worldwide for premium aluminum, copper, and silver brazing solutions
            </p>
          </RevealItem>
          <RevealItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <LinkButton href="/products" variant="accent">
                Explore Our Products
                <ChevronRight className="ml-1 h-5 w-5" />
              </LinkButton>
              <RequestQuoteDialog
                trigger={
                  <Button size="lg" className={linkButtonClasses("outline-light")}>
                    Request Quote
                  </Button>
                }
              />
            </div>
          </RevealItem>
          <RevealItem>
            <ul className="flex flex-wrap gap-3 justify-center pt-2 text-sm">
              {trustBadges.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
                >
                  <CheckCircle2 className="h-4 w-4 text-vibha-teal" />
                  {label}
                </li>
              ))}
            </ul>
          </RevealItem>
        </RevealStagger>
      </div>
    </section>
  )
}
