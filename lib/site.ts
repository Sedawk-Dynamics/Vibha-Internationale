/**
 * Site-wide settings — the single place to change contact details, links and menus.
 * Every page, the navbar, the footer and the WhatsApp button read from here.
 */

export const site = {
  name: "Vibha Internationale",
  tagline: "Precision Brazing Solutions for Modern Industries",
  description:
    "Vibha Internationale has been established with the primary aim of delivering optimum products to our clients. Our goal is to be recognized as a premier supplier of top-class brazing materials in India.",

  email: "sales@vibhainternational.co.in",

  /** First entry is the primary number used for "Call" buttons. */
  phones: [
    { label: "+91 800 777 0827", tel: "+918007770827" },
    { label: "+91 98765 43210", tel: "+919876543210" },
  ],

  whatsapp: {
    /** Country code + number, digits only */
    number: "918007775753",
    message: "Hi, I'm interested in your products",
  },

  address: {
    lines: ["67/5, D-3 Block, MIDC", "Chinchwad, Pune 411 026", "Maharashtra, India"],
    mapEmbed: "https://maps.google.com/maps?q=18.6500678,73.7928287&z=17&output=embed",
    directions: "https://maps.app.goo.gl/LNXNoYB7gJgDHmNo9",
  },

  hours: ["Mon – Fri: 9:00 AM – 6:00 PM", "Sat: 9:00 AM – 1:00 PM", "Sun: Closed"],

  links: {
    shop: "https://staging.vibha.sedawk.cloud/",
    shopCatalog: "https://staging.vibha.sedawk.cloud/shop/",
    blog: "https://staging.vibha.sedawk.cloud/blog/",
  },
} as const

export const primaryPhone = site.phones[0]

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`

export type NavLink = { href: string; label: string; external?: boolean }

/** Main menu. "products" marks where the Products mega-menu sits. */
export const mainNav: (NavLink | "products")[] = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About Us" },
  "products",
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact Us" },
  { href: site.links.blog, label: "Blog", external: true },
  { href: "/faqs", label: "FAQ's" },
]

export const productCategories = [
  {
    title: "Aluminum Brazing Alloys",
    href: "/products/brazing-filler-metals/aluminium-to-aluminium",
    image: "/categories/aluminium-to-aluminium.webp",
    description: "Aluminium-to-aluminium brazing rods, wires and rings",
  },
  {
    title: "Copper / Silver / Brass Alloys",
    href: "/products/brazing-filler-metals/copper-silver-brass",
    image: "/categories/copper-silver-brass.webp",
    description: "BCuP, silicon bronze and silver-bearing brazing alloys",
  },
  {
    title: "Brazing Fluxes & Paste",
    href: "/products/brazing-fluxes-paste",
    image: "/categories/brazing-fluxes-paste.webp",
    description: "Furnace, torch and paste-form fluxes plus ready-to-use brazing pastes",
  },
  {
    title: "Industrial Cleaning Chemicals",
    href: "/products/cleaning-chemicals",
    image: "/categories/cleaning-chemicals.webp",
    description: "Degreasers, metal cleaners and protective coatings",
  },
] as const
