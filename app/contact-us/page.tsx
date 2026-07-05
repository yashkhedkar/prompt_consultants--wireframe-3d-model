

import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { ParallaxImage } from "@/components/parallax-image"
import { AnimatedButton } from "@/components/animated-button"

export const metadata = {
  title: "Contact Prompt Consultants | 24/7 Emergency Support for Boiler Feed Pumps",
  description: "24/7 emergency support for critical pump breakdowns. Our expert team is always ready to respond swiftly and ensure your operations run without interruption.",
  keywords: ["contact Prompt Consultants", "emergency support", "boiler feed pumps", "industrial maintenance", "24/7 hotline", "pump services"],
  openGraph: {
    title: "Contact Prompt Consultants | 24/7 Emergency Support for Boiler Feed Pumps",
    description: "24/7 emergency support for critical pump breakdowns. Our expert team is always ready to respond swiftly and ensure your operations run without interruption.",
    type: "website",
  },
}

export default function ContactPage() {
  return (
    <>

      <main>
        {/* Hero Section */}
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 px-6 md:px-12 text-white overflow-hidden bg-black">
          {/* Background Image */}


          <div className="absolute inset-0">
            <ParallaxImage
              src="/images/agricultural-silos-building-exterior (1).jpg"
              alt="Industrial background"
              className="h-full w-full opacity-50"
              priority
            />
          </div>


          <div className="absolute inset-0 bg-black/60 pointer-events-none" />

          <div className="container mx-auto max-w-6xl relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">Get in touch</h1>
            <p className="text-xl leading-relaxed opacity-90 max-w-2xl">
              24/7 emergency support for critical pump breakdowns. Our expert team is always ready to
              respond swiftly and ensure your operations run without interruption.
            </p>
          </div>
        </section>

        {/* Emergency Contact Highlight */}
        <section className="py-12 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Clock className="h-6 w-6" />
              <h2 className="text-2xl font-semibold text-white">24/7 Emergency Hotline</h2>
            </div>
            <a
              href="tel:‪+919822013308‬"
              className="text-4xl md:text-5xl font-light hover:opacity-80 transition-opacity text-white"
            >
              ‪+91 98220 13308‬
            </a>
            <p className="mt-4 text-white/90">Rapid response within 2 hours for critical breakdowns</p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-16">
              {/* General Inquiries */}
              <div>
                <h2 className="text-2xl font-light mb-8 uppercase text-sm tracking-wider text-muted-foreground">
                  General Inquiries
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Email</h3>
                    <a
                      href="mailto:info@promptconsultants.in"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      info@promptconsultants.in
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Office Phone</h3>
                    <a
                      href="tel:‪+912027403308‬"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      +91 20 2740 3308
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Mobile</h3>
                    <a
                      href="tel:+919822013308"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      +91 98220 13308
                    </a>
                  </div>
                </div>
              </div>

              {/* Service Requests */}
              <div>
                <h2 className="text-2xl font-light mb-8 uppercase text-sm tracking-wider text-muted-foreground">
                  Service Requests
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Emergency Maintenance</h3>
                    <p className="text-sm text-muted-foreground mb-2">24/7 rapid response team</p>
                    <a
                      href="tel:+919822013308"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      +91 98220 13308
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Spare Parts Orders</h3>
                    <p className="text-sm text-muted-foreground mb-2">Mr. Ganesh Ingle - Founder</p>
                    <a
                      href="mailto:info@promptconsultants.in"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      info@promptconsultants.in
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Consultancy Services</h3>
                    <p className="text-sm text-muted-foreground mb-2">Energy audits & condition monitoring</p>
                    <a
                      href="mailto:info@promptconsultants.in"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      info@promptconsultants.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Careers */}
              <div>
                <h2 className="text-2xl font-light mb-8 uppercase text-sm tracking-wider text-muted-foreground">
                  Careers
                </h2>
                <div>
                  <h3 className="font-semibold mb-2">Join Our Team</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Explore opportunities in industrial pump engineering
                  </p>
                  <a
                    href="mailto:careers@promptconsultants.in"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    careers@promptconsultants.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Head Office Location */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233] text-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-light mb-16">Head Office</h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-semibold mb-4 uppercase text-sm tracking-wider text-white">
                  Pune Office
                </h3>
                <address className="not-italic space-y-3 text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 mt-1 flex-shrink-0" />
                    <div>
                      <p>Plot No. C-131/5, MIDC,</p>
                      <p>Chinchwad, Pune - 411019</p>
                      <p>Maharashtra, India</p>
                    </div>
                  </div>
                  <a
                    href="tel:+912027403308"
                    className="flex items-center gap-3 mt-4 hover:opacity-70 transition-opacity"
                  >
                    <Phone className="h-5 w-5 text-white" />
                    +91 20 2740 3308
                  </a>
                  <a
                    href="tel:+919822013308"
                    className="flex items-center gap-3 hover:opacity-70 transition-opacity"
                  >
                    <Phone className="h-5 w-5 text-white" />
                    +91 98220 13308
                  </a>
                  <a
                    href="mailto:info@promptconsultants.in"
                    className="flex items-center gap-3 hover:opacity-70 transition-opacity"
                  >
                    <Mail className="h-5 w-5" />
                    info@promptconsultants.in
                  </a>
                </address>

                <div className="mt-8 text-white">
                  <h4 className="font-semibold mb-3 text-white">Office Hours</h4>
                  <p className="text-sm text-muted-foreground text-white">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                  <p className="text-sm text-muted-foreground text-white">Sunday: Closed (Emergency services available 24/7)</p>
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-neutral-200 rounded-lg overflow-hidden">
                <ParallaxImage
                  src="/images/engineer-refinery-inspection-safety.jpg"
                  alt="Prompt Consultants facility"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-light mb-8">Service Coverage</h2>
            <p className="text-xl text-neutral-600 mb-12 max-w-3xl">
              While our head office is in Pune, we provide nationwide service coverage across India with
              rapid deployment capabilities for emergency situations.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-3">Western India</h3>
                <ul className="text-sm text-neutral-600 space-y-1">
                  <li>Maharashtra</li>
                  <li>Gujarat</li>
                  <li>Rajasthan</li>
                  <li>Madhya Pradesh</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Northern India</h3>
                <ul className="text-sm text-neutral-600 space-y-1">
                  <li>Delhi NCR</li>
                  <li>Uttar Pradesh</li>
                  <li>Haryana</li>
                  <li>Punjab</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Southern India</h3>
                <ul className="text-sm text-neutral-600 space-y-1">
                  <li>Karnataka</li>
                  <li>Tamil Nadu</li>
                  <li>Andhra Pradesh</li>
                  <li>Telangana</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white text-center">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-light mb-8">Ready to ensure zero downtime?</h2>
            <p className="text-lg mb-8 opacity-90">
              Contact us today for a consultation or request immediate emergency support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton
                href="mailto:info@promptconsultants.in"
                variant="fluid-green"
              >
                Request Quote
              </AnimatedButton>
              <AnimatedButton
                href="tel:+919822013308"
                variant="fluid-green"
              >
                Emergency Hotline
              </AnimatedButton>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}