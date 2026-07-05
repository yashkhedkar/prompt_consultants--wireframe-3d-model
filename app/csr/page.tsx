

import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxZoomImage } from "@/components/parallax-zoom-image"
import { AnimatedButton } from "@/components/animated-button"


export const metadata = {
  title: "Corporate Social Responsibility | Sustainable Industrial Practices - Prompt Consultants",
  description: "Committed to sustainable industrial practices, community development, and environmental stewardship across India's manufacturing landscape.",
  keywords: ["corporate social responsibility", "CSR", "sustainable practices", "industrial sustainability", "community development", "environmental stewardship", "energy efficiency"],
  openGraph: {
    title: "Corporate Social Responsibility | Sustainable Industrial Practices - Prompt Consultants",
    description: "Committed to sustainable industrial practices, community development, and environmental stewardship across India's manufacturing landscape.",
    type: "website",
  },
}

export default function CSRPage() {
  return (
    <>

      <main>
        {/* Hero Section */}
        <section className="relative py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">
              Corporate Social Responsibility
            </h1>
            <p className="text-xl leading-relaxed opacity-90 max-w-2xl">
              Committed to sustainable industrial practices, community development, and environmental
              stewardship across India's manufacturing landscape.
            </p>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <ScrollReveal>
                <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                  <ParallaxZoomImage
                    src="/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg"
                    alt="Sustainable industrial practices"
                    className="w-full h-full"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="flex flex-col justify-center">
                  <h2 className="text-3xl md:text-4xl font-light mb-6">
                    Building a Sustainable Industrial Future
                  </h2>
                  <p className="text-neutral-600 leading-relaxed">
                    At Prompt Consultants, we believe that technical excellence must go hand-in-hand with
                    social and environmental responsibility. Our CSR initiatives focus on reducing industrial
                    carbon footprints, empowering local communities, and promoting safety across all operations.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CSR Pillars */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-neutral-50">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16">Our CSR Pillars</h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-12">
              <ScrollReveal>
                <div className="bg-white p-8 rounded-lg">
                  <h3 className="text-2xl font-light mb-4">Energy Efficiency & Sustainability</h3>
                  <p className="text-neutral-600 mb-4">
                    We help industries reduce energy consumption through advanced pump efficiency audits,
                    cutting operational costs while minimizing environmental impact.
                  </p>
                  <ul className="text-sm text-neutral-600 space-y-2">
                    <li>• Free energy audits for SME manufacturers</li>
                    <li>• Carbon footprint reduction consultancy</li>
                    <li>• Renewable energy integration for pump systems</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="bg-white p-8 rounded-lg">
                  <h3 className="text-2xl font-light mb-4">Skill Development & Employment</h3>
                  <p className="text-neutral-600 mb-4">
                    Training the next generation of industrial engineers through apprenticeships and technical
                    skill development programs in partnership with ITIs across Maharashtra.
                  </p>
                  <ul className="text-sm text-neutral-600 space-y-2">
                    <li>• Annual intake of 10+ apprentices from local ITIs</li>
                    <li>• Free pump maintenance workshops for students</li>
                    <li>• Employment opportunities for skilled technicians</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-white p-8 rounded-lg">
                  <h3 className="text-2xl font-light mb-4">Industrial Safety Advocacy</h3>
                  <p className="text-neutral-600 mb-4">
                    Promoting workplace safety standards and best practices across client facilities to ensure
                    zero-accident work environments.
                  </p>
                  <ul className="text-sm text-neutral-600 space-y-2">
                    <li>• Safety training for maintenance teams</li>
                    <li>• Compliance with OSHA and BIS standards</li>
                    <li>• Emergency response protocol workshops</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="bg-white p-8 rounded-lg">
                  <h3 className="text-2xl font-light mb-4">Community Development</h3>
                  <p className="text-neutral-600 mb-4">
                    Supporting communities around industrial areas through education sponsorships and
                    infrastructure development initiatives.
                  </p>
                  <ul className="text-sm text-neutral-600 space-y-2">
                    <li>• Scholarships for engineering students</li>
                    <li>• Local school infrastructure support</li>
                    <li>• Healthcare camps in industrial townships</li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Impact Statistics */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">Our Impact (2024)</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-4 gap-12 text-center">
              <ScrollReveal>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">25+</div>
                  <p className="text-white/80">Apprentices Trained</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">15%</div>
                  <p className="text-white/80">Avg. Energy Savings Delivered</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">500+</div>
                  <p className="text-white/80">Safety Training Hours</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">₹10L+</div>
                  <p className="text-white/80">Community Investment</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Recent Initiatives */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16">Recent Initiatives</h2>
            </ScrollReveal>

            <div className="space-y-12">
              <ScrollReveal>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                    <ParallaxZoomImage
                      src="/images/engineer-refinery-inspection-safety.jpg"
                      alt="Training program"
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-light mb-4">
                      Industrial Apprenticeship Program 2024
                    </h3>
                    <p className="text-neutral-600 mb-4">
                      Partnered with 5 government ITIs in Pune and Pimpri-Chinchwad to provide hands-on
                      training in boiler feed pump maintenance for 30 students.
                    </p>
                    <p className="text-sm text-neutral-500">January 2024 - December 2024</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1">
                    <h3 className="text-2xl font-light mb-4">
                      Energy Efficiency Awareness Campaign
                    </h3>
                    <p className="text-neutral-600 mb-4">
                      Conducted free energy audits for 15 small-scale manufacturers in MIDC Chinchwad,
                      identifying potential savings of ₹2 crore annually through pump optimization.
                    </p>
                    <p className="text-sm text-neutral-500">March 2024 - May 2024</p>
                  </div>
                  <div className="relative aspect-video bg-muted rounded-lg overflow-hidden order-1 md:order-2">
                    <ParallaxZoomImage
                      src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg"
                      alt="Energy audit"
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233] text-center">
          <div className="container mx-auto max-w-4xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-8 text-white">Partner With Us</h2>
              <p className="text-xl text-white mb-8 leading-relaxed">
                If you're an educational institution, NGO, or industry partner interested in collaborating
                on CSR initiatives, we'd love to hear from you.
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
