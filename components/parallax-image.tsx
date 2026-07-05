"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  speed?: number
  priority?: boolean
  sizes?: string
  triggerStart?: string
}

export function ParallaxImage({ src, alt, className = "", speed = 0.5, priority = false, sizes, triggerStart = "top bottom" }: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const cleanupContainerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return

    const container = containerRef.current
    const image = imageRef.current
    cleanupContainerRef.current = container

    // Parallax effect (separate from reveal)
    gsap.to(image, {
      yPercent: -20 * speed,
      scale: 1.35,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: triggerStart,
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === cleanupContainerRef.current) trigger.kill()
      })
    }
  }, [speed])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={imageRef} className="absolute inset-0 scale-110">
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          loading="eager"
          sizes={sizes}
        />
      </div>
    </div>
  )
}