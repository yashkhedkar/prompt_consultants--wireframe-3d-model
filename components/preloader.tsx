"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"

export function Preloader() {
  const [isComplete, setIsComplete] = useState(false)
  const preloaderRef = useRef<HTMLDivElement>(null)
  const spinnerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  const pathname = usePathname()

  useEffect(() => {
    // Reset state when pathname changes
    setIsComplete(false)

    // Simulate loading progress
    const timer = setTimeout(() => {
      if (!preloaderRef.current || !spinnerRef.current) return

      const tl = gsap.timeline({
        onComplete: () => {
          setIsComplete(true)
        },
      })

      // GKC-style preloader exit animation
      tl.to(spinnerRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      })
        .to(
          logoRef.current,
          {
            y: -20,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          },
          "-=0.2"
        )
        .to(preloaderRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
        })
    }, 2000) // 2 second minimum load time

    return () => clearTimeout(timer)
  }, [pathname])

  if (isComplete) return null

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary"
      style={{ willChange: "opacity" }}
    >
      {/* Logo */}
      <div ref={logoRef} className="mb-8 text-white">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-bold tracking-tight">PROMPT</span>
          <span className="text-sm uppercase tracking-wider opacity-80">
            Consultants
          </span>
        </div>
      </div>

      {/* GKC-style spinner with dots */}
      <div ref={spinnerRef} className="relative h-16 w-16">
        <div className="spinner-dots">
          <div className="spinner-dot spinner-dot-1" />
          <div className="spinner-dot spinner-dot-2" />
          <div className="spinner-dot spinner-dot-3" />
          <div className="spinner-dot spinner-dot-4" />
        </div>
      </div>


    </div>
  )
}
