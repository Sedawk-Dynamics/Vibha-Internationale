import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Shows the whole image inside a fixed-ratio box without cropping it.
 * Product photos come in mixed shapes (16:9, 3:2, portrait bags), so any
 * space the photo doesn't cover is filled with a blurred copy of itself
 * instead of empty bars. The parent must be `relative` with a set size.
 */
export function FitImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  /** Extra classes for the sharp foreground image (e.g. hover zoom). */
  className?: string
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        className="object-cover scale-110 blur-2xl opacity-70"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-contain", className)}
      />
    </>
  )
}
