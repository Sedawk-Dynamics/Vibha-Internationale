import { MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

/** Floating WhatsApp chat button (bottom-right on every page). Number is set in lib/site.ts. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-50 rounded-full bg-[#25D366] p-4 text-white shadow-lg transition-all duration-300 hover:bg-[#20BA5A] hover:shadow-xl"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />

      <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Chat with us on WhatsApp
      </span>

      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping" />
    </a>
  )
}
