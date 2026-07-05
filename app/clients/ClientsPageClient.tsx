"use client"



import { ScrollReveal } from "@/components/scroll-reveal"
import { ClientLogosGrid } from "@/components/client-logos-grid"
import { AnimatedCounter } from "@/components/animated-counter"
import { useState } from "react"
import Image from "next/image"

const allClientLogos = [
  { name: "Ultra Tech Cement", industry: "Cement", logo: "/images/logos/ultratech.webp" },
  { name: "JSW Steels", industry: "Steel", logo: "/images/logos/jsw.png" },
  { name: "Avadh Sugar & Energy Ltd", industry: "Sugar", logo: "/images/logos/avadh.png" },
  { name: "Tata Steel", industry: "Steel", logo: "/images/logos/Tata-Steel-Logo-300x172.jpg" },
  { name: "NTPC", industry: "Power", logo: "/images/logos/ntpc.svg" },
  { name: "Ambuja Cements", industry: "Cement", logo: "/images/logos/Ambuja_Cements.svg.png" },
  { name: "Hindalco Industries", industry: "Aluminium", logo: "/images/logos/hindalco.svg" },
  { name: "Balaji Sugar Mills", industry: "Sugar", logo: "/images/logos/balaji_sugar.svg" },
  { name: "IOCL", industry: "Oil & Gas", logo: "/images/logos/indian oil.png" },
  { name: "Grasim Industries", industry: "Cement", logo: "/images/logos/grasim.svg" },
  { name: "Shree Cement", industry: "Cement", logo: "/images/logos/shree_cement.svg" },
  { name: "Reliance Industries", industry: "Petrochemical", logo: "/images/logos/reliance.svg" },
  { name: "ACC Limited", industry: "Cement", logo: "/images/logos/acc.webp" },
]

const industries = [
  "All Industries",
  "Cement",
  "Steel",
  "Power Generation",
  "Chemical",
  "Sugar",
  "Paper & Pulp",
  "Petrochemical",
]

const featuredClients = [
  {
    name: "Ultra Tech Cement",
    industry: ["Cement"],
    partnership: "Since 2015",
    image: "/images/agricultural-silos-building-exterior.jpg",
    services: "24/7 Emergency Maintenance, Spare Parts Supply",
  },
  {
    name: "JSW Steels",
    industry: ["Steel"],
    partnership: "Since 2016",
    image: "/images/environmental-pollution-factory-exterior-night.jpg",
    services: "Emergency Support, Consultancy, Installation",
  },
  {
    name: "Tata Steel",
    industry: ["Steel"],
    partnership: "Since 2017",
    image: "/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg",
    services: "Preventive Maintenance Contracts, OEM Parts",
  },
  {
    name: "NTPC (National Thermal Power Corporation)",
    industry: ["Power Generation"],
    partnership: "Since 2018",
    image: "/images/arc-welding-steel-construction-site.jpg",
    services: "Condition Monitoring, Energy Audits",
  },
]

const otherClients = [
  {
    name: "Ambuja Cements",
    location: "Maharashtra",
    services: "Maintenance Contracts",
    partnership: "Since 2019",
  },
  {
    name: "Hindalco Industries",
    location: "Gujarat",
    services: "Spare Parts & Emergency Support",
    partnership: "Since 2018",
  },
  {
    name: "Balaji Sugar Mills",
    location: "Karnataka",
    services: "Pump Installation & Commissioning",
    partnership: "Since 2020",
  },
  {
    name: "IOCL (Indian Oil Corporation)",
    location: "Pan India",
    services: "Consultancy & Energy Audits",
    partnership: "Since 2017",
  },
  {
    name: "Grasim Industries (Aditya Birla Group)",
    location: "Madhya Pradesh",
    services: "24/7 Emergency Maintenance",
    partnership: "Since 2016",
  },
  {
    name: "Shree Cement",
    location: "Rajasthan",
    services: "Condition Monitoring, Spare Parts",
    partnership: "Since 2021",
  },
]

export default function ClientsPageClient() {
  const [activeFilter, setActiveFilter] = useState("All Industries")

  return (
    <>

      <main>
        {/* Hero Section */}
        <section className="relative py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">Our Clients</h1>
            <p className="text-lg max-w-2xl leading-relaxed opacity-90">
              Trusted by India's leading industrial giants across cement, steel, power, and chemical sectors.
              Our commitment to operational excellence has earned us long-term partnerships with over 50 major
              facilities nationwide.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 px-6 md:px-12 border-b border-border bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-wrap gap-4">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setActiveFilter(industry)}
                  className={`px-6 py-2 text-sm uppercase tracking-wider transition-colors ${activeFilter === industry
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                    }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Clients */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-neutral-50">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16">Featured Partnerships</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredClients
                .filter(
                  (client) =>
                    activeFilter === "All Industries" || client.industry.includes(activeFilter)
                )
                .map((client, index) => (
                  <ScrollReveal key={index} delay={index * 100}>
                    <div className="group bg-white overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative aspect-[16/9] bg-muted overflow-hidden">
                        <Image
                          fill
                          src={client.image}
                          alt={client.name}
                          objectFit="cover"
                          className="group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                          {client.industry.join(" • ")}
                        </div>
                        <h3 className="text-2xl font-light mb-2">{client.name}</h3>
                        <p className="text-sm text-neutral-600 mb-4">{client.partnership}</p>
                        <p className="text-sm text-neutral-700">{client.services}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
            </div>
          </div>
        </section>

        {/* All Clients List */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16">More Valued Clients</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-3 gap-8">
              {otherClients.map((client, index) => (
                <ScrollReveal key={index} delay={index * 50}>
                  <div className="border-b border-border pb-6">
                    <h3 className="text-xl font-light mb-2">{client.name}</h3>
                    <div className="text-sm text-neutral-600 space-y-1">
                      <p>{client.location}</p>
                      <p>{client.services}</p>
                      <p className="text-neutral-500">{client.partnership}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              <ScrollReveal>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">
                    <AnimatedCounter end={50} suffix="+" />
                  </div>
                  <p className="text-white/80">Major Industrial Clients</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">
                    <AnimatedCounter end={500} suffix="+" />
                  </div>
                  <p className="text-white/80">Pump Installations</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">
                    <AnimatedCounter end={98} suffix="%" />
                  </div>
                  <p className="text-white/80">Client Retention Rate</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div>
                  <div className="text-5xl md:text-6xl font-light mb-4">24/7</div>
                  <p className="text-white/80">Emergency Support</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Client Logos Grid */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
          <div className="container mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">Trusted By Industry Leaders</h2>
            </ScrollReveal>
            <ClientLogosGrid clients={allClientLogos} />
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233] text-white">
          <div className="container mx-auto max-w-4xl">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-light mb-16 text-center ">Client Testimonials</h2>
            </ScrollReveal>
            <div className="space-y-12">
              <ScrollReveal>
                <blockquote className="bg-transparant p-8 md:p-12 border-white border-l-1 border-l-white">
                  <p className="text-xl font-light mb-6 leading-relaxed text-white">
                    "Prompt Consultants' rapid response team has been instrumental in maintaining zero downtime
                    across our cement plants. Their technical expertise and genuine OEM parts give us complete
                    confidence."
                  </p>
                  <footer className="text-sm text-white">
                    <strong>Maintenance Head</strong> — Ultra Tech Cement
                  </footer>
                </blockquote>
              </ScrollReveal>
              <ScrollReveal>
                <blockquote className="bg-[#57a233] p-8 md:p-12 text-white  border-white border-l-1 border-l-white ">
                  <p className="text-xl font-light mb-6 leading-relaxed">
                    "The energy audit conducted by Prompt Consultants identified efficiency improvements that
                    reduced our operational costs by 15%. Their consultancy services are world-class."
                  </p>
                  <footer className="text-sm text-white">
                    <strong>Chief Engineer</strong> — NTPC Power Plant
                  </footer>
                </blockquote>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}
