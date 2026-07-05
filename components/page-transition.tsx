"use client"

import { useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const spinnerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!overlayRef.current || !contentRef.current || !spinnerRef.current || !logoRef.current) return

    const tl = gsap.timeline()

    // Reset states for the new page load
    // We want the overlay to be covering the screen initially when the route changes
    gsap.set(overlayRef.current, { scaleY: 1, transformOrigin: "top" })
    gsap.set(spinnerRef.current, { opacity: 1, scale: 1 })
    gsap.set(logoRef.current, { opacity: 1, y: 0 })
    gsap.set(contentRef.current, { opacity: 0, y: 15 })

    // Sequence:
    // 1. Overlay is visible.
    // 2. Animate out (Logo/Spinner fade/scale out -> Overlay slides away -> Content fades in)

    tl.to(spinnerRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 0.4,
      ease: "power3.inOut",
      delay: 0.2, // Short delay to show the spinner briefly
    })
      .to(
        logoRef.current,
        {
          y: -20,
          opacity: 0,
          duration: 0.4,
          ease: "power3.inOut",
        },
        "-=0.3"
      )
      .to(overlayRef.current, {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 0.5,
        ease: "power3.inOut",
      })
      .to(
        contentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        },
        "-=0.3"
      )

    return () => {
      tl.kill()
    }
  }, [pathname])

  return (
    <>
      {/* Transition overlay with Logo and Spinner */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-primary"
        style={{ transform: "scaleY(1)", willChange: "transform" }}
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

        {/* Spinner */}
        <div ref={spinnerRef} className="relative h-16 w-16">
          <div className="spinner-dots">
            <div className="spinner-dot spinner-dot-1" />
            <div className="spinner-dot spinner-dot-2" />
            <div className="spinner-dot spinner-dot-3" />
            <div className="spinner-dot spinner-dot-4" />
          </div>
        </div>
      </div>

      {/* Content wrapper */}
      <div ref={contentRef} style={{ willChange: "opacity, transform" }}>
        {children}
      </div>
    </>
  )
}
