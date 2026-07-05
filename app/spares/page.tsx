

import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxImage } from "@/components/parallax-image"
import Image from "next/image"
import { BrandCards } from "@/components/brand-cards"
import { AnimatedButton } from "@/components/animated-button"

export const metadata = {
  title: "Spare Parts & Equipment | Genuine OEM Components - Prompt Consultants",
  description: "Genuine OEM components and premium replacement parts for all major boiler feed pump brands. Guaranteed authenticity, rapid delivery, and expert technical support.",
  keywords: ["spare parts", "OEM components", "KSB parts", "Sulzer parts", "Weir Group parts", "pump components", "boiler feed pump spares", "industrial equipment"],
  openGraph: {
    title: "Spare Parts & Equipment | Genuine OEM Components - Prompt Consultants",
    description: "Genuine OEM components and premium replacement parts for all major boiler feed pump brands. Guaranteed authenticity, rapid delivery, and expert technical support.",
    type: "website",
  },
}

export default function SparesPage() {
  return (
    <>

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-black text-white">
          <div className="absolute inset-0">
            <ParallaxImage
              src="/images/spare_parts_hero.png"
              alt="Spare parts background"
              className="h-full w-full opacity-50"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="container relative z-10 mx-auto px-6 md:px-12 py-32">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">Spare Parts & Equipment</h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed opacity-80">
              Genuine OEM components and premium replacement parts for all major boiler feed pump brands.
              Guaranteed authenticity, rapid delivery, and expert technical support.
            </p>
          </div>
        </section>

        {/* Parts Overview Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <ScrollReveal>
                <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                  <ParallaxImage
                    src="/images/pump_impeller_detail.png"
                    alt="Precision machined components"
                    className="h-full w-full"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="flex flex-col justify-center">
                  <h2 className="text-3xl md:text-4xl font-light mb-6">
                    Precision-engineered components from world-leading manufacturers.
                  </h2>
                  <p className="text-neutral-600 leading-relaxed">
                    Every component we supply is sourced directly from OEMs or certified distributors,
                    ensuring 100% compatibility and performance reliability.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Supported Brands Section */}
        <section className="py-8 md:py-12 px-6 md:px-12 bg-[#57a233]">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl text-center text-white md:text-4xl font-light mb-8">Supported Brands</h2>
            </ScrollReveal>

            <BrandCards />
          </div>
        </section>

        {/* Component Categories Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white text-black">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-light mb-16">Component Categories</h2>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Rotating Components */}
              <div>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">
                  <ParallaxImage
                    src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg"
                    alt="Rotating components"
                    className="h-full w-full"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Rotating Components</h3>
                <ul className="text-neutral-600 leading-relaxed space-y-2">
                  <li>• Impellers (all stages)</li>
                  <li>• Shafts and shaft sleeves</li>
                  <li>• Wear rings and bushings</li>
                  <li>• Coupling assemblies</li>
                  <li>• Thrust bearings</li>
                </ul>
              </div>

              {/* Sealing Systems */}
              <div>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">

                  <ParallaxImage
                    src="/images/arc-welding-steel-construction-site.jpg"
                    alt="Rotating components"
                    className="h-full w-full"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Sealing Systems</h3>
                <ul className="text-neutral-600 leading-relaxed space-y-2">
                  <li>• Mechanical seals (all types)</li>
                  <li>• Seal support systems</li>
                  <li>• O-rings and gaskets</li>
                  <li>• Barrier fluid reservoirs</li>
                  <li>• Gland packing sets</li>
                </ul>
              </div>

              {/* Hydraulic Components */}
              <div>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">


                  <ParallaxImage
                    src="/images/engineer-refinery-inspection-safety.jpg"
                    alt="Rotating components"
                    className="h-full w-full"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Hydraulic Components</h3>
                <ul className="text-neutral-600 leading-relaxed space-y-2">
                  <li>• Suction and discharge casings</li>
                  <li>• Diffusers and volutes</li>
                  <li>• Balance discs</li>
                  <li>• Interstage bushings</li>
                  <li>• Labyrinths and seals</li>
                </ul>
              </div>

              {/* Instrumentation & Controls */}
              <div>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-6">

                  <ParallaxImage
                    src="/images/agricultural-silos-building-exterior (1).jpg"
                    alt="Rotating components"
                    className="h-full w-full"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">Instrumentation & Controls</h3>
                <ul className="text-neutral-600 leading-relaxed space-y-2">
                  <li>• Pressure transmitters</li>
                  <li>• Temperature sensors</li>
                  <li>• Vibration monitors</li>
                  <li>• Level switches</li>
                  <li>• Control valves</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Quality Assurance Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-8">Quality Assurance</h2>
              <p className="text-xl text-white/90 leading-relaxed mb-12">
                All spare parts come with manufacturer certificates, material test reports, and performance
                guarantees. We maintain stringent quality control throughout our supply chain to ensure every
                component meets or exceeds OEM specifications.
              </p>
              <div className="grid md:grid-cols-3 gap-8 text-left">
                <div>
                  <h3 className="text-2xl font-bold mb-2">100%</h3>
                  <p className="text-white/90">Genuine OEM Components</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">24-48hrs</h3>
                  <p className="text-white/90">Delivery Time (Stock Items)</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">5000+</h3>
                  <p className="text-white/90">Parts Delivered Annually</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-32 px-4 md:px-12 bg-[#57A233] text-center">
          <div className="container mx-auto max-w-4xl">
            <ScrollReveal>
              <h2 className="text-2xl md:text-4xl font-light mb-8 text-white">Need Genuine Spare Parts?</h2>
              <p className="text-xl text-white mb-8 leading-relaxed">
                Contact us for OEM components and rapid delivery.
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