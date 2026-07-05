

import { ServiceAccordion } from "@/components/service-accordion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxImage } from "@/components/parallax-image"
import { AnimatedButton } from "@/components/animated-button"
import Image from "next/image"

export const metadata = {
  title: "Boiler Feed Pump Services | Hanumatrix - Industrial Solutions",
  description: "Comprehensive boiler feed pump solutions designed to eliminate downtime, optimize performance, and ensure operational excellence across India's most demanding industrial environments.",
  keywords: ["boiler feed pumps", "industrial maintenance", "pump solutions", "emergency maintenance", "spare parts", "consultancy services"],
  openGraph: {
    title: "Boiler Feed Pump Services | Hanumatrix - Industrial Solutions",
    description: "Comprehensive boiler feed pump solutions designed to eliminate downtime, optimize performance, and ensure operational excellence across India's most demanding industrial environments.",
    type: "website",
  },
}

export default function ServicesPage() {
  return (
    <>

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-black text-white">
          <div className="absolute inset-0">
            <ParallaxImage
              src="/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg"
              alt="Industrial background"
              className="h-full w-full opacity-50"
              priority
            />
          </div>
          <div className="container relative z-10 mx-auto px-6 md:px-12 py-32 ">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">Our Services</h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed opacity-90">
              Comprehensive boiler feed pump solutions designed to eliminate downtime, optimize performance,
              and ensure operational excellence across India's most demanding industrial environments.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <ScrollReveal>
                <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                  <ParallaxImage
                    src="/images/engineer-refinery-inspection-safety.jpg"
                    alt="Industrial pump maintenance"
                    className="h-full w-full"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="flex flex-col justify-center">
                  <h2 className="text-3xl md:text-4xl font-light mb-6">
                    End-to-end boiler feed pump expertise with zero-downtime commitment.
                  </h2>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal>
              <ServiceAccordion />
            </ScrollReveal>
          </div>
        </section>

        {/* Industrial Facility Image */}
        <section className="w-full">
          <div className="relative aspect-[21/9] bg-muted overflow-hidden">
            <ParallaxImage
              src="/images/environmental-pollution-factory-exterior-night.jpg"
              alt="Power generation facility"
              className="h-full w-full"
            />
          </div>
        </section>

        {/* Core Services Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-light mb-16">Core Service Offerings</h2>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Emergency Maintenance */}
              <div className="group cursor-pointer">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">
                  <ParallaxImage
                    src="/images/arc-welding-steel-construction-site.jpg"
                    alt="Emergency maintenance"
                    className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">24/7 Emergency Maintenance</h3>
                <p className="text-white/80 leading-relaxed">
                  Rapid response within 2 hours for critical pump breakdowns. Our expert technicians are available
                  round-the-clock to minimize downtime and restore operations swiftly with preventive and corrective
                  maintenance strategies.
                </p>
              </div>

              {/* Consultancy Services */}
              <div className="group cursor-pointer">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">

                  <ParallaxImage
                    src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg"
                    alt="technical consultancy"
                    className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Expert Consultancy</h3>
                <p className="text-white/80 leading-relaxed">
                  Pump selection analysis, energy efficiency audits, condition-based monitoring, and reliability
                  engineering assessments. We optimize your pump systems for maximum efficiency and longevity.
                </p>
              </div>

              {/* Spare Parts Supply */}
              <div className="group cursor-pointer">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">

                  <ParallaxImage
                    src="/images/detail-shot-machinery.jpg"
                    alt="technical consultancy"
                    className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                  />

                </div>
                <h3 className="text-2xl font-light mb-4">Premium Spare Parts</h3>
                <p className="text-white/80 leading-relaxed">
                  Genuine OEM components for KSB, Sulzer, Weir, and all major brands. ANSI B73.1M standard parts,
                  complete impeller assemblies, shaft components, and mechanical seals delivered with guaranteed
                  authenticity.
                </p>
              </div>

              {/* Installation & Commissioning */}
              <div className="group cursor-pointer">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">

                  <ParallaxImage
                    src="/images/agricultural-silos-building-exterior.jpg"
                    alt="technical consultancy"
                    className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Installation & Commissioning</h3>
                <p className="text-white/80 leading-relaxed">
                  Complete turnkey installation services for new boiler feed pump systems. From foundation design to
                  final commissioning, we ensure seamless integration with your existing infrastructure and operational
                  requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-32 px-4 md:px-12 bg-[#57A233] text-center">
          <div className="container mx-auto max-w-4xl">
            <ScrollReveal>
              <h2 className="text-2xl md:text-4xl font-light mb-8 text-white">Need Expert Pump Services?</h2>
              <p className="text-xl text-white mb-8 leading-relaxed">
                Our team is ready to assist with emergency repairs, maintenance, and consultancy.
              </p>
              <AnimatedButton href="/contact-us" variant="fluid">
                Get in Touch
              </AnimatedButton>
            </ScrollReveal>
          </div>
        </section>
      </main>

    </>
  )
}