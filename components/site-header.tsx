"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { gsap } from "gsap"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true) // Track if header should be dark (white text) or light (black text)
  const menuRef = useRef<HTMLDivElement>(null)
  const navLinksRef = useRef<HTMLAnchorElement[]>([])
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Detect scroll position and update header color and visibility
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        
        // Dark/Light logic
        const shouldBeDark = currentScrollY < window.innerHeight * 0.5
        setIsDark(shouldBeDark)

        // Visibility logic
        if (currentScrollY < 10) {
          setIsVisible(true)
        } else if (currentScrollY > lastScrollY.current) {
          // Scrolling down
          setIsVisible(false)
        } else {
          // Scrolling up
          setIsVisible(true)
        }

        lastScrollY.current = currentScrollY
        ticking = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animate menu open/close
  useEffect(() => {
    if (!menuRef.current) return

    if (menuOpen) {
      // Menu opening animation
      const tl = gsap.timeline()

      tl.fromTo(menuRef.current,
        { clipPath: 'circle(0% at 100% 0%)' },
        {
          clipPath: 'circle(150% at 100% 0%)',
          duration: 0.8, // Faster overlay animation
          ease: 'power3.inOut'
        }
      )

      // Stagger nav links to start BEFORE overlay completes (overlap)
      tl.fromTo(navLinksRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05, // Faster sequence
          duration: 0.6, // Faster animation speed
          ease: 'power3.out'
        },
        '-=0.6' // Start 0.6s before overlay finishes
      )
    }
  }, [menuOpen])

  // Keyboard accessibility: focus management and escape handling
  useEffect(() => {
    if (menuOpen) {
      // Focus the close button when menu opens
      if (closeButtonRef.current) {
        closeButtonRef.current.focus()
      }

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          handleCloseMenu()
          return
        }

        if (event.key === 'Tab') {
          const focusableElements = [
            closeButtonRef.current,
            ...navLinksRef.current.filter(link => link)
          ].filter(Boolean) as HTMLElement[]

          const firstElement = focusableElements[0]
          const lastElement = focusableElements[focusableElements.length - 1]

          if (event.shiftKey) {
            // Shift + Tab
            if (document.activeElement === firstElement) {
              event.preventDefault()
              lastElement.focus()
            }
          } else {
            // Tab
            if (document.activeElement === lastElement) {
              event.preventDefault()
              firstElement.focus()
            }
          }
        }
      }

      document.addEventListener('keydown', handleKeyDown)

      return () => {
        document.removeEventListener('keydown', handleKeyDown)
      }
    } else {
      // Restore focus to menu button when menu closes
      if (menuButtonRef.current) {
        menuButtonRef.current.focus()
      }
    }
  }, [menuOpen])

  // Router for programmatic navigation
  const router = useRouter()

  // Close the mobile menu when the route changes (this handles the cleanup after navigation)
  const pathname = usePathname()
  useEffect(() => {
    if (menuOpen) {
      // Add a small delay to ensure PageTransition overlay is fully covering
      // before we remove the sidebar overlay.
      const timer = setTimeout(() => {
        setMenuOpen(false)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [pathname])

  const handleCloseMenu = (onComplete?: () => void, preserveOverlay: boolean = false) => {
    if (!menuRef.current) return

    const tl = gsap.timeline({
      onComplete: () => {
        if (!preserveOverlay) {
          setMenuOpen(false)
        }
        if (onComplete) onComplete()
      }
    })

    tl.to(navLinksRef.current, {
      y: -30,
      opacity: 0,
      stagger: 0.05, // Faster stagger
      duration: 0.4, // Faster fade out
      ease: 'power2.inOut'
    })

    if (!preserveOverlay) {
      tl.to(menuRef.current, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.6, // Faster overlay close
        ease: 'power3.inOut',
        // delay removed for instant close
      }) // Slight overlap removed for clearer timing
    }
  }

  const handleNavigation = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    // If already on this page, just close the menu without navigating
    if (pathname === path) {
      handleCloseMenu()
      return
    }

    // Start closing animation immediately, but keep overlay mounted until route change
    handleCloseMenu(undefined, true)

    // Trigger navigation shortly after animation starts to create overlap
    // This reduces the "gap" between menu close and page transition
    setTimeout(() => {
      router.push(path)
    }, 100)
  }

  // Router prefetch helper for header links
  const prefetchRoute = (path: string) => {
    try {
      if (router && typeof router.prefetch === 'function') router.prefetch(path)
    } catch (e) {
      // ignore
    }
  }

  return (
    <>
      <header
        ref={headerRef}
        suppressHydrationWarning
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-300 bg-transparent pointer-events-none",
          isVisible ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <Link
          href="/"
          onMouseEnter={() => prefetchRoute('/')}
          suppressHydrationWarning
          className={cn(
            "flex items-center gap-2 hover:opacity-80 transition-opacity pointer-events-auto",
            isDark ? "text-white" : "text-black"
          )}
        >
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">PROMPT</span>
            <span className="text-[10px] uppercase tracking-wider">
              Consultants
            </span>
          </div>
        </Link>

        <Button
          ref={menuButtonRef}
          variant="ghost"
          size="sm"
          onClick={() => setMenuOpen(true)}
          className={cn(
            "gap-2 transition-colors pointer-events-auto",
            isDark ? "text-white hover:bg-white/10" : "text-black hover:bg-black/10"
          )}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          suppressHydrationWarning
        >
          <span className="text-sm uppercase tracking-wider">Menu</span>
          <span className="sr-only">Open menu</span>
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </header>

      {/* Full-screen menu overlay (GKC-style) - Removed backdrop-blur for performance/smoothness */}
      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="fixed inset-0 z-100 bg-primary"
          style={{ willChange: 'clip-path' }}
        >
          <div className="flex items-center justify-between px-6 py-4 md:px-12">
            <Link
              href="/"
              onMouseEnter={() => prefetchRoute('/')}
              className="flex items-center gap-2 text-white"
              onClick={handleNavigation('/')}
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight">PROMPT</span>
                <span className="text-[10px] uppercase tracking-wider">
                  Consultants
                </span>
              </div>
            </Link>

            <Button
              ref={closeButtonRef}
              variant="ghost"
              size="sm"
              onClick={() => handleCloseMenu()}
              className="text-white hover:bg-white/10"
              aria-label="Close menu"
              aria-expanded={false}
              aria-controls="mobile-navigation"
            >
              <span className="sr-only">Close menu</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </Button>
          </div>

          <nav role="navigation" aria-label="Main navigation" className="flex flex-col items-center justify-start gap-2 py-6">
            <Link
              href="/"
              onMouseEnter={() => prefetchRoute('/')}
              ref={(el) => { if (el) navLinksRef.current[0] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/')}
            >
              <span className="relative">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/about-us"
              onMouseEnter={() => prefetchRoute('/about-us')}
              ref={(el) => { if (el) navLinksRef.current[1] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/about-us')}
            >
              <span className="relative">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/services"
              onMouseEnter={() => prefetchRoute('/services')}
              ref={(el) => { if (el) navLinksRef.current[2] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/services')}
            >
              <span className="relative">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/spares"
              onMouseEnter={() => prefetchRoute('/spares')}
              ref={(el) => { if (el) navLinksRef.current[3] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/spares')}
            >
              <span className="relative">
                Spares & Equipment
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/clients"
              onMouseEnter={() => prefetchRoute('/clients')}
              ref={(el) => { if (el) navLinksRef.current[4] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/clients')}
            >
              <span className="relative">
                Our Clients
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/media"
              onMouseEnter={() => prefetchRoute('/media')}
              ref={(el) => { if (el) navLinksRef.current[5] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/media')}
            >
              <span className="relative">
                Media
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/csr"
              onMouseEnter={() => prefetchRoute('/csr')}
              ref={(el) => { if (el) navLinksRef.current[6] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/csr')}
            >
              <span className="relative">
                CSR
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/careers"
              onMouseEnter={() => prefetchRoute('/careers')}
              ref={(el) => { if (el) navLinksRef.current[7] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/careers')}
            >
              <span className="relative">
                Careers
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
            <div className="w-24 h-px my-2" />
            <Link
              href="/contact-us"
              onMouseEnter={() => prefetchRoute('/contact-us')}
              ref={(el) => { if (el) navLinksRef.current[8] = el }}
              className="nav-link text-2xl md:text-3xl font-light text-white relative group"
              style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
              onClick={handleNavigation('/contact-us')}
            >
              <span className="relative">
                Contact Us
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>

          </nav>
        </div>
      )}
    </>
  )
}
