import { Logo } from "@/components/brand/logo"
import { LinkButton } from "@/components/common/link-button"
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal"
import { site } from "@/lib/site"

/** Full-screen splash hero on the landing page ("/"). */
export function LandingHero() {
  return (
    <section className="relative flex items-center justify-center text-center px-4 overflow-hidden h-[calc(100vh-116px)] min-h-[560px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center animate-kenburns"
        style={{ backgroundImage: "url('/industrial-brazing-process-close-up.jpg')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/70" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-vibha-purple/40 to-vibha-teal/40" />

      <Reveal
        immediate
        scale={0.96}
        y={24}
        duration={0.9}
        className="relative z-10 max-w-2xl rounded-2xl border border-white/20 bg-white/5 p-6 md:p-10 shadow-xl backdrop-blur-md"
      >
        <RevealStagger immediate delayChildren={0.45} staggerChildren={0.12}>
          <RevealItem>
            <div className="mb-6 flex justify-center">
              <Logo variant="dark" href={null} width={400} height={150} imageClassName="h-24 md:h-32 w-auto" priority />
            </div>
          </RevealItem>
          <RevealItem>
            <h1 className="mb-3 text-3xl md:text-5xl font-bold text-white">{site.name}</h1>
          </RevealItem>
          <RevealItem>
            <p className="mb-2 text-lg md:text-xl font-medium text-white">{site.tagline}</p>
          </RevealItem>
          <RevealItem>
            <p className="mb-8 text-white/85">
              Delivering high-performance alloys, fluxes, and expertise for reliable and durable joints.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LinkButton href="/home" variant="accent">
                Explore Website
              </LinkButton>
              <LinkButton href={site.links.shop} variant="outline-light">
                Visit Shop
              </LinkButton>
            </div>
          </RevealItem>
        </RevealStagger>
      </Reveal>
    </section>
  )
}
