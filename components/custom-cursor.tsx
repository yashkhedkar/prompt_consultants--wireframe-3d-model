"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isHidden, setIsHidden] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Handle client-side mounting to avoid hydration mismatch
  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
    setIsMounted(true)
    if (!isTouchDevice) {
      setIsHidden(false)
    }
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
    if (!cursor || !cursorDot || isTouchDevice) return

    let mouseX = 0
    let mouseY = 0

    // Mouse move handler (GKC-style smooth follow)
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.6,
        ease: "power2.out",
      })

      gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
      })
    }

    // Mouse enter/leave handlers
    const handleMouseEnter = () => setIsHidden(false)
    const handleMouseLeave = () => setIsHidden(true)

    // Hover effect for links and buttons
    const handleElementHover = (hovering: boolean) => {
      setIsHovering(hovering)
    }

    // Add event listeners for hoverable elements
    const hoverableElements = document.querySelectorAll(
      'a, button, [role="button"], input[type="submit"]'
    )

    hoverableElements.forEach((el) => {
      el.addEventListener("mouseenter", () => handleElementHover(true))
      el.addEventListener("mouseleave", () => handleElementHover(false))
    })

    // Add global mouse listeners
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)

    // Cleanup
    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)

      hoverableElements.forEach((el) => {
        el.removeEventListener("mouseenter", () => handleElementHover(true))
        el.removeEventListener("mouseleave", () => handleElementHover(false))
      })
    }
  }, [isMounted])

  // Don't render anything until mounted on client
  if (!isMounted) return null

  return (
    <>
      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9998] hidden mix-blend-difference transition-opacity duration-300 md:block ${
          isHidden ? "opacity-0" : "opacity-100"
        }`}
        style={{
          width: isHovering ? "60px" : "40px",
          height: isHovering ? "60px" : "40px",
          marginLeft: isHovering ? "-30px" : "-20px",
          marginTop: isHovering ? "-30px" : "-20px",
          transition: "width 0.3s ease, height 0.3s ease, margin 0.3s ease",
        }}
      >
        <div className="h-full w-full rounded-full border-2 border-white" />
      </div>

      {/* Cursor dot */}
      <div
        ref={cursorDotRef}
        className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference transition-opacity duration-300 md:block ${
          isHidden ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Hide default cursor */}
      <style jsx global>{`
        @media (min-width: 768px) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  )
}
