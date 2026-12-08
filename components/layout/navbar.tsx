"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, Phone, Mail, ShoppingCart } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { EmailLink } from "@/components/common/email-link"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { cn } from "@/lib/utils"
import { site, primaryPhone, mainNav, productCategories, type NavLink } from "@/lib/site"

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearCloseTimer = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = null
  }

  const closeAllMenus = () => {
    clearCloseTimer()
    setMobileMenuOpen(false)
    setProductsOpen(false)
    setMobileProductsOpen(false)
  }

  const openProducts = () => {
    clearCloseTimer()
    setProductsOpen(true)
  }

  // Delay closing so the cursor can cross the gap between button and panel
  const scheduleCloseProducts = () => {
    clearCloseTimer()
    closeTimer.current = setTimeout(() => setProductsOpen(false), 180)
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      clearCloseTimer()
    }
  }, [])

  // Close menus on route change
  useEffect(closeAllMenus, [pathname])

  // Close mega-menu on Escape or click outside
  useEffect(() => {
    if (!productsOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProductsOpen(false)
    const onPointer = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest("[data-products-menu]")) setProductsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onPointer)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onPointer)
    }
  }, [productsOpen])

  const isActive = (href: string) => pathname === href
  const isProductActive = pathname?.startsWith("/products")

  return (
    <div className={cn("sticky top-0 z-50 transition-shadow duration-300", isScrolled && "shadow-lg")}>
      <ContactBar />

      {/* Main navigation */}
      <header className="bg-background/95 backdrop-blur-md border-b border-border/60">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <Logo width={280} height={70} imageClassName="h-16 md:h-20 w-auto" priority />

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
              {mainNav.map((item) =>
                item === "products" ? (
                  <div
                    key="products"
                    data-products-menu
                    className="relative"
                    onMouseEnter={openProducts}
                    onMouseLeave={scheduleCloseProducts}
                  >
                    <button
                      type="button"
                      onClick={() => (productsOpen ? setProductsOpen(false) : openProducts())}
                      aria-haspopup="true"
                      aria-expanded={productsOpen}
                      className={cn(
                        "flex items-center gap-1 px-5 py-2.5 text-sm font-bold uppercase tracking-wide rounded-md transition-all duration-300",
                        "bg-linear-to-r from-yellow-400 to-yellow-500 text-gray-900 hover:shadow-lg hover:shadow-yellow-400/30",
                        isProductActive && "ring-2 ring-vibha-teal/40",
                      )}
                    >
                      Products
                      <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", productsOpen && "rotate-180")} />
                    </button>
                  </div>
                ) : (
                  <DesktopNavLink key={item.href} link={item} active={isActive(item.href)} />
                ),
              )}
            </nav>

            <button
              type="button"
              className="lg:hidden text-foreground p-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background animate-in slide-in-from-top-2 duration-300">
            <nav className="container mx-auto px-4 py-4 space-y-1" aria-label="Mobile">
              {mainNav.map((item) =>
                item === "products" ? (
                  <div key="products">
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((v) => !v)}
                      aria-expanded={mobileProductsOpen}
                      className="flex items-center justify-between w-full px-4 py-3 text-sm font-bold uppercase text-gray-900 bg-linear-to-r from-yellow-400 to-yellow-500 rounded-md"
                    >
                      Products
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform duration-300", mobileProductsOpen && "rotate-180")}
                      />
                    </button>
                    {mobileProductsOpen && (
                      <div className="pl-4 pt-1 space-y-1 animate-in slide-in-from-top-1 duration-200">
                        <MobileNavLink link={{ href: "/products", label: "All Products" }} onClick={closeAllMenus} sub />
                        {productCategories.map((p) => (
                          <MobileNavLink key={p.href} link={{ href: p.href, label: p.title }} onClick={closeAllMenus} sub />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <MobileNavLink key={item.href} link={item} onClick={closeAllMenus} />
                ),
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Products mega-menu — sibling of <header> so it sits flush under the navbar */}
      {productsOpen && (
        <div
          data-products-menu
          onMouseEnter={openProducts}
          onMouseLeave={scheduleCloseProducts}
          className="absolute top-full left-0 right-0 bg-background shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 z-40"
        >
          <div className="container mx-auto px-8 py-10 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
              <div className="lg:col-span-3 lg:border-r border-border lg:pr-10">
                <h3 className="text-2xl font-bold text-foreground mb-3">Brazing Excellence</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Vibha Internationale offers a comprehensive range of high-quality brazing materials and solutions.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href="/products"
                    onClick={closeAllMenus}
                    className="px-5 py-2.5 bg-vibha-teal text-white font-semibold rounded-lg hover:bg-vibha-teal/90 transition-colors text-center text-sm shadow-md"
                  >
                    All Products
                  </Link>
                  <a
                    href={site.links.shopCatalog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-600 transition-colors text-center text-sm shadow-md"
                  >
                    Shop
                  </a>
                </div>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {productCategories.map((product) => (
                  <Link key={product.href} href={product.href} onClick={closeAllMenus} className="group">
                    <div className="flex flex-col h-full bg-muted/40 rounded-lg overflow-hidden border border-border hover:border-vibha-teal hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                      <div className="relative h-36 overflow-hidden bg-muted">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(min-width: 1024px) 30vw, 90vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="text-sm font-bold text-foreground mb-1.5 group-hover:text-vibha-teal transition-colors">
                          {product.title}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{product.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/** Thin teal strip above the navbar: phone, email, shop, theme toggle. */
function ContactBar() {
  const divider = <span className="hidden sm:inline text-white/40">|</span>
  return (
    <div className="bg-vibha-teal text-white">
      <div className="container mx-auto px-4 py-2 flex items-center justify-end gap-4 sm:gap-6 text-sm">
        <a href={`tel:${primaryPhone.tel}`} className="hidden sm:flex items-center gap-2 hover:text-white/80 transition-colors">
          <Phone className="h-4 w-4" />
          <span className="hidden md:inline">{primaryPhone.label}</span>
        </a>
        {divider}
        <EmailLink className="hidden sm:flex items-center gap-2 hover:text-white/80 transition-colors">
          <Mail className="h-4 w-4" />
          <span className="hidden md:inline">{site.email}</span>
        </EmailLink>
        {divider}
        <a
          href={site.links.shop}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-white/80 transition-colors"
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="hidden sm:inline">Shop</span>
        </a>
        <span className="text-white/40">|</span>
        <ThemeToggle />
      </div>
    </div>
  )
}

function DesktopNavLink({ link, active }: { link: NavLink; active: boolean }) {
  const className = cn(
    "relative px-4 xl:px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors",
    active ? "text-vibha-teal" : "text-foreground/80 hover:text-vibha-teal",
  )
  const underline = (
    <span
      className={cn(
        "absolute left-1/2 -bottom-0.5 h-0.5 -translate-x-1/2 rounded-full bg-vibha-teal transition-all duration-300",
        active ? "w-6" : "w-0",
      )}
    />
  )

  if (link.external) {
    return (
      <a href={link.href} className={className}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} aria-current={active ? "page" : undefined}>
      {link.label}
      {underline}
    </Link>
  )
}

function MobileNavLink({ link, onClick, sub }: { link: NavLink; onClick: () => void; sub?: boolean }) {
  const className = cn(
    "block px-4 rounded-md hover:bg-muted hover:text-vibha-teal transition-colors",
    sub ? "py-2.5 text-sm font-medium text-foreground/80" : "py-3 text-sm font-bold uppercase text-foreground",
  )
  if (link.external) {
    return (
      <a href={link.href} className={className}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} onClick={onClick} className={className}>
      {link.label}
    </Link>
  )
}
