"use client"

import type React from "react"
import { toast } from "sonner"
import { site } from "@/lib/site"

interface EmailLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Defaults to the site's sales email (lib/site.ts) */
  email?: string
  subject?: string
}

/**
 * Email link that works even when the visitor has no default mail app.
 *
 * A plain `mailto:` link does nothing on many desktops (no mail client set up).
 * This keeps the `mailto:` behaviour, and additionally copies the address to the
 * clipboard and shows a toast with an "Open in Gmail" fallback.
 */
export function EmailLink({ email = site.email, subject, children, onClick, ...props }: EmailLinkProps) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ""
  const mailto = `mailto:${email}${query}`
  const gmail =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}` +
    (subject ? `&su=${encodeURIComponent(subject)}` : "")

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    navigator.clipboard?.writeText(email).catch(() => {})
    toast(`Email address copied: ${email}`, {
      description: "If your mail app didn't open, paste the address or use Gmail.",
      action: {
        label: "Open in Gmail",
        onClick: () => window.open(gmail, "_blank", "noopener,noreferrer"),
      },
      duration: 6000,
    })
  }

  return (
    <a href={mailto} onClick={handleClick} {...props}>
      {children ?? email}
    </a>
  )
}
