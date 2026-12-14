import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { Section, SectionHeader } from "@/components/common/section"
import { LinkButton } from "@/components/common/link-button"
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal"
import { site } from "@/lib/site"
import { FitImage } from "@/components/common/fit-image"

const bestSellers = [
  {
    title: "SU-TA 200 Brazing Wire",
    image: "/products/su-ta-200/photo-01.webp",
    href: "/products/brazing-filler-metals/aluminium-to-aluminium/flux-injected-cored/su-ta-200",
  },
  {
    title: "SKA-TA/TB 200 Brazing Rod",
    image: "/products/ska-ta-tb-200/photo-01.webp",
    href: "/products/brazing-filler-metals/aluminium-to-aluminium/flux-mixed-sintered/ska-ta-tb-200",
  },
  {
    title: "0726 Aluminium Flux Powder",
    image: "/products/0726-powder/photo-01.webp",
    href: "/products/brazing-fluxes-paste/torch-flux/0726-powder",
  },
  {
    title: "BCuP-2 Copper Brazing Rod",
    image: "/products/bcup-2/photo-01.webp",
    href: "/products/brazing-filler-metals/copper-silver-brass/bcup-2",
  },
]

export function BestSellers() {
  return (
    <Section>
      <SectionHeader
        title="Best Selling Products"
        subtitle="Comprehensive range of high-quality brazing materials and chemicals"
      />

      <RevealStagger staggerChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product) => (
          <RevealItem key={product.title}>
            <Link
              href={product.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-vibha-teal hover:shadow-xl"
            >
              <div className="relative aspect-3/2 shrink-0 overflow-hidden bg-muted">
                <FitImage
                  src={product.image}
                  alt={product.title}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-vibha-teal transition-colors">
                  {product.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-vibha-teal">
                  View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <LinkButton href={site.links.shop} variant="accent">
          Shop Now
          <ChevronRight className="ml-1 h-5 w-5" />
        </LinkButton>
        <LinkButton href="/products" variant="outline">
          View All Products
          <ChevronRight className="ml-1 h-5 w-5" />
        </LinkButton>
      </Reveal>
    </Section>
  )
}
