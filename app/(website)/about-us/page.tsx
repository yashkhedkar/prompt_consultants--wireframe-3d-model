

import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"
import { ParallaxImage } from "@/components/parallax-image"
import { ParallaxText } from "@/components/parallax-text"
import { ParallaxSection } from "@/components/parallax-section"
import { Timeline } from "@/components/timeline"
import { AnimatedButton } from "@/components/animated-button"

export const metadata = {
  title: "About Prompt Consultants | Boiler Feed Pump Experts Since 2014",
  description: "Engineering excellence in boiler feed pump systems since 2014. Founded by industry veteran Mr. Ganesh Ingle, we've built our reputation on technical precision, rapid response, and unwavering commitment to industrial reliability.",
  keywords: ["Prompt Consultants", "boiler feed pumps", "industrial engineering", "Mr. Ganesh Ingle", "pump maintenance", "industrial reliability"],
  openGraph: {
    title: "About Prompt Consultants | Boiler Feed Pump Experts Since 2014",
    description: "Engineering excellence in boiler feed pump systems since 2014. Founded by industry veteran Mr. Ganesh Ingle, we've built our reputation on technical precision, rapid response, and unwavering commitment to industrial reliability.",
    type: "website",
  },
}

export default function AboutPage() {
  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 px-4 md:px-12 bg-black text-white">
          <div className="absolute inset-0">
            <ParallaxImage
              src="/images/inspection.jpg"
              alt="About Prompt Consultants background"
              className="h-full w-full opacity-50"
              priority
              triggerStart="top top"

            />

          </div>
          <div className="container relative z-10 mx-auto px-6 md:px-12">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-light mb-8">About Prompt Consultants</h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed opacity-90">
              Engineering excellence in boiler feed pump systems since 2014. Founded by industry veteran
              Mr. Ganesh Ingle, we've built our reputation on technical precision, rapid response, and
              unwavering commitment to industrial reliability.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <ParallaxSection speed={0.1}>
          <section className="py-12 md:py-32 px-4 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <div className="grid md:grid-cols-2 gap-12 mb-20">
                <ScrollReveal>
                  <ParallaxImage
                    src="/images/engineer-refinery-inspection-safety.jpg"
                    alt="Prompt Consultants team"
                    className="aspect-[4/3]"
                    speed={0.3}
                  />
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <div className="flex flex-col justify-center">
                    <h2 className="text-2xl md:text-4xl font-light mb-6">Our Mission</h2>
                    <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                      To deliver zero-downtime boiler feed pump solutions that power India's industrial
                      infrastructure. We combine deep technical expertise with rapid response capabilities
                      to ensure our clients' operations run seamlessly, 24/7/365.
                    </p>
                    <p className="text-lg text-neutral-600 leading-relaxed">
                      Every maintenance call, every spare part delivery, every consultancy service is driven
                      by our commitment to operational excellence and client success.
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <ScrollReveal delay={200}>
                  <div className="flex flex-col justify-center">
                    <h2 className="text-2xl md:text-4xl font-light mb-6">Our Vision</h2>
                    <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                      To be India's most trusted partner for critical boiler feed pump operations, setting
                      the benchmark for technical excellence, innovation, and customer service in the
                      industrial maintenance sector.
                    </p>
                    <p className="text-lg text-neutral-600 leading-relaxed">
                      We envision a future where every major industrial facility in India relies on Prompt
                      Consultants for their most critical pump systems.
                    </p>
                  </div>
                </ScrollReveal>
                <ScrollReveal>
                  <ParallaxImage
                    src="/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg"
                    alt="Industrial excellence"
                    className="aspect-[4/3]"
                    speed={0.3}
                  />
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Our Values */}
        <ParallaxSection speed={0.12}>
          <section className="py-12 md:py-32 px-4 md:px-12 bg-[#57a233] text-white">
            <div className="container mx-auto max-w-6xl">
              <ScrollReveal>
                <h2 className="text-2xl md:text-4xl font-light mb-16 text-center">Our Core Values</h2>
              </ScrollReveal>

              <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                <ScrollReveal>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-[#57a233] text-2xl font-bold">1</span>
                    </div>
                    <h3 className="text-2xl font-light mb-4">Technical Excellence</h3>
                    <p className="text-white/90 leading-relaxed">
                      We invest continuously in training, certifications, and cutting-edge knowledge to
                      deliver the highest quality service. Our team includes certified engineers trained
                      by leading OEMs like KSB, Sulzer, and Weir.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-[#57a233] text-2xl font-bold">2</span>
                    </div>
                    <h3 className="text-2xl font-light mb-4">Rapid Response</h3>
                    <p className="text-white/90 leading-relaxed">
                      Time is money in industrial operations. Our 24/7 emergency response team guarantees
                      on-site arrival within 2 hours for critical breakdowns, minimizing downtime and
                      production losses.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-[#57a233] text-2xl font-bold">3</span>
                    </div>
                    <h3 className="text-2xl font-light mb-4">Integrity & Trust</h3>
                    <p className="text-white/90 leading-relaxed">
                      We supply only genuine OEM parts, provide transparent pricing, and deliver on our
                      commitments. Our 98% client retention rate reflects the trust we've earned over a
                      decade.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Company Timeline */}
        <ParallaxSection speed={0.1}>
          <section className="py-12 md:py-32 px-4 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <ScrollReveal>
                <h2 className="text-2xl md:text-4xl font-light mb-16">Our Journey</h2>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <Timeline />
              </ScrollReveal>
            </div>
          </section>
        </ParallaxSection>

        {/* Leadership */}
        <ParallaxSection speed={0.1}>
          <section className="py-12 md:py-32 px-4 md:px-12 bg-primary text-white">
            <div className="container mx-auto max-w-6xl">
              <ScrollReveal>
                <h2 className="text-2xl md:text-4xl font-light mb-16 text-center">Leadership</h2>
              </ScrollReveal>

              <div className="max-w-3xl mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-8">
                    <div className="w-32 h-32 bg-white/10 rounded-full mx-auto mb-6"></div>
                    <h3 className="text-2xl font-light mb-2">Mr. Ganesh Ingle</h3>
                    <p className="text-white/80 mb-6">Founder & Managing Director</p>
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <div className="text-center">
                    <p className="text-lg leading-relaxed mb-6 opacity-90">
                      With over 30 years of experience in industrial pump systems, Mr. Ganesh Ingle founded
                      Prompt Consultants in 2014 with a vision to transform boiler feed pump maintenance in
                      India.
                    </p>
                    <p className="text-lg leading-relaxed opacity-90">
                      His deep technical expertise, commitment to quality, and customer-first approach have
                      been the foundation of our company's growth from a startup to serving 50+ major
                      industrial clients across India.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Why Choose Us */}
        <ParallaxSection speed={0.1}>
          <section className="py-12 md:py-32 px-4 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <ScrollReveal>
                <h2 className="text-2xl md:text-4xl font-light mb-16">Why Choose Prompt Consultants</h2>
              </ScrollReveal>

              <div className="grid md:grid-cols-2 gap-12">
                <ScrollReveal>
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-2xl font-light mb-4">10+ Years of Excellence</h3>
                    <p className="text-neutral-600 leading-relaxed">
                      Since 2014, we've delivered consistent, reliable service to India's largest industrial
                      facilities. Our track record speaks for itself.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-2xl font-light mb-4">50+ Major Clients</h3>
                    <p className="text-neutral-600 leading-relaxed">
                      Trusted by Ultra Tech Cement, JSW Steels, Tata Steel, NTPC, and other industry leaders
                      across cement, steel, and power sectors.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-2xl font-light mb-4">500+ Successful Installations</h3>
                    <p className="text-neutral-600 leading-relaxed">
                      From emergency repairs to complete system installations, we've handled every challenge
                      with technical precision and professionalism.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-2xl font-light mb-4">98% Client Retention</h3>
                    <p className="text-neutral-600 leading-relaxed">
                      Our clients stay with us year after year because we deliver on our promises and exceed
                      expectations consistently.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* CTA */}
        <section className="py-12 md:py-32 px-4 md:px-12 bg-[#57A233] text-center">
          <div className="container mx-auto max-w-4xl">
            <ScrollReveal>
              <h2 className="text-2xl md:text-4xl font-light mb-8 text-white">Ready to Partner With Us?</h2>
              <p className="text-xl text-white mb-8 leading-relaxed">
                Join India's leading industrial facilities in experiencing zero-downtime excellence.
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