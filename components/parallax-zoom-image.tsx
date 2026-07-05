"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  try {
    gsap.registerPlugin(ScrollTrigger)
  } catch (e) { }
}

interface ParallaxZoomImageProps {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  loading?: "eager" | "lazy"
}

export function ParallaxZoomImage({ src, alt, className = "", sizes, priority, loading }: ParallaxZoomImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return

    const container = containerRef.current
    const image = imageRef.current

    if (process.env.NODE_ENV === "development") console.debug("ParallaxZoomImage init", container)

    const anim = gsap.to(image, {
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    })
    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [])

  return (
    <div ref={containerRef} className={`relative overflow-hidden w-full h-full ${className}`}>
      <div ref={imageRef} className="absolute inset-0 w-full h-full will-change-transform">
        <Image
          fill
          src={src}
          alt={alt}
          className="object-cover"
          sizes={sizes}
          priority={priority}
          loading={loading}
        />
      </div>
    </div>
  )
}
