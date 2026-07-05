import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Logo and tagline */}
          <div className="lg:col-span-3">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex flex-col">
                <span className="text-4xl font-bold tracking-tight">PROMPT</span>
                <span className="text-xs uppercase tracking-wider mt-1">
                  Consultants
                </span>
              </div>
            </Link>
            <p className="text-lg mt-6">Powering Industrial Excellence</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <nav className="flex flex-col gap-3">
              <Link href="/services" className="text-foreground hover:opacity-70 transition-opacity">
                Services
              </Link>
              <Link href="/spares" className="text-foreground hover:opacity-70 transition-opacity">
                Spares & Equipment
              </Link>
              <Link href="/clients" className="text-foreground hover:opacity-70 transition-opacity">
                Our Clients
              </Link>
              <Link href="/media" className="text-foreground hover:opacity-70 transition-opacity">
                Media
              </Link>
              <Link href="/csr" className="text-foreground hover:opacity-70 transition-opacity">
                CSR
              </Link>
              <Link href="/careers" className="text-foreground hover:opacity-70 transition-opacity">
                Careers
              </Link>
              <Link href="/contact-us" className="text-foreground hover:opacity-70 transition-opacity">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Head Office */}
          <div className="lg:col-span-3">
            <h3 className="font-semibold mb-3 uppercase text-sm tracking-wider text-muted-foreground">Head Office</h3>
            <address className="not-italic text-sm space-y-1">
              <p>Plot No. C-131/5, MIDC,</p>
              <p>Chinchwad, Pune - 411019</p>
              <p>Maharashtra, India</p>
              <p className="mt-3">+91 20 2740 3308</p>
              <p>+91 98220 13308</p>
              <p className="mt-3">info@promptconsultants.in</p>
            </address>
          </div>

          {/* Emergency Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-3 uppercase text-sm tracking-wider text-muted-foreground">24/7 Emergency</h3>
            <address className="not-italic text-sm space-y-1">
              <p className="font-semibold text-base">+91 98220 13308</p>
              <p className="mt-3 text-muted-foreground">Round-the-clock support</p>
              <p className="text-muted-foreground">for critical breakdowns</p>
            </address>
          </div>

          {/* Quick Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-3 uppercase text-sm tracking-wider text-muted-foreground">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/contact-us" className="hover:opacity-70 transition-opacity">
                Request Quote
              </Link>
              <Link href="/services" className="hover:opacity-70 transition-opacity">
                Service Request
              </Link>
              <Link href="/spares" className="hover:opacity-70 transition-opacity">
                Order Spares
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex gap-6">
            <Link
              href="https://www.linkedin.com/company/prompt-consultants"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <Link href="/contact-us" className="hover:text-foreground transition-colors">
              Contact Us
            </Link>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <span className="text-xs">© 2025 Prompt Consultants. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
