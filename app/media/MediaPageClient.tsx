"use client"



import { ScrollReveal } from "@/components/scroll-reveal"
import { useState } from "react"
import { ParallaxZoomImage } from "@/components/parallax-zoom-image"
import { AnimatedButton } from "@/components/animated-button"

const categories = [
  "All Media",
  "Company News",
  "Industry Insights",
  "Client Success Stories",
  "Technical Articles",
  "Events & Training",
]

const mediaArticles = [
  {
    title: "Prompt Consultants Launches 24/7 Emergency Response Center",
    category: "Company News",
    date: "March 2025",
    image: "/images/engineer-refinery-inspection-safety.jpg",
  },
  {
    title: "Strategic Partnership with Leading OEM Manufacturers Announced",
    category: "Company News",
    date: "January 2025",
    image: "/images/closeup-view-cylindrical-grinder-industrial-concept.jpg",
  },
  {
    title: "Celebrating 10 Years of Industrial Excellence",
    category: "Company News",
    date: "October 2024",
    image: "/images/arc-welding-steel-construction-site.jpg",
  },
  {
    title: "Ultra Tech Cement Extends Partnership for Another 5 Years",
    category: "Client Success Stories",
    date: "September 2024",
    image: "/images/agricultural-silos-building-exterior.jpg",
  },
  {
    title: "Energy Efficiency Best Practices for Boiler Feed Pumps",
    category: "Technical Articles",
    date: "August 2024",
    image: "/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg",
  },
  {
    title: "Successful Zero-Downtime Installation at JSW Steels",
    category: "Client Success Stories",
    date: "July 2024",
    image: "/images/environmental-pollution-factory-exterior-night.jpg",
  },
  {
    title: "Annual Technical Training Workshop for ITI Students",
    category: "Events & Training",
    date: "June 2024",
    image: "/images/detail-shot-machinery.jpg",
  },
  {
    title: "Pump Condition Monitoring: A Preventive Maintenance Revolution",
    category: "Industry Insights",
    date: "May 2024",
    image: "/images/agricultural-silos-building-exterior (1).jpg",
  },
]

const mediaArticles2 = [
  {
    title: "pump1",
    category: "pump",
    date: "March 2025",
    image: "/images/pump4.jpg",
  },
  {
    title: "pump2",
    category: "pump",
    date: "January 2025",
    image: "/images/pump5.jpg",
  },
  {
    title: "pump3",
    category: "pump",
    date: "October 2024",
    image: "/images/pump6.jpg",
  },
  {
    title: "pump4",
    category: "pump",
    date: "September 2024",
    image: "/images/pump7.jpg",
  },
  {
    title: "pump5",
    category: "pump",
    date: "August 2024",
    image: "/images/pump8.jpg",
  },
  {
    title: "pump6",
    category: "pump",
    date: "July 2024",
    image: "/images/pump10.jpg",
  },
  {
    title: "pump7",
    category: "pump",
    date: "June 2024",
    image: "/images/pump4.jpg",
  },
  {
    title: "pump8",
    category: "pump",
    date: "May 2024",
    image: "/images/pump5.jpg",
  },
  {
    title: "pump9",
    category: "pump",
    date: "April 2024",
    image: "/images/pump6.jpg",
  },
  // Expanded items
  {
    title: "pump10",
    category: "pump",
    date: "March 2024",
    image: "/images/pump7.jpg",
  },
  {
    title: "pump11",
    category: "pump",
    date: "February 2024",
    image: "/images/pump8.jpg",
  },
  {
    title: "pump12",
    category: "pump",
    date: "January 2024",
    image: "/images/pump10.jpg",
  },
  {
    title: "pump13",
    category: "pump",
    date: "December 2023",
    image: "/images/pump4.jpg",
  },
  {
    title: "pump14",
    category: "pump",
    date: "November 2023",
    image: "/images/pump5.jpg",
  },
  {
    title: "pump15",
    category: "pump",
    date: "October 2023",
    image: "/images/pump6.jpg",
  },
  {
    title: "pump16",
    category: "pump",
    date: "September 2023",
    image: "/images/pump7.jpg",
  },
  {
    title: "pump17",
    category: "pump",
    date: "August 2023",
    image: "/images/pump8.jpg",
  },
  {
    title: "pump18",
    category: "pump",
    date: "July 2023",
    image: "/images/pump10.jpg",
  },
]

export default function MediaPageClient() {
  const [activeFilter, setActiveFilter] = useState("All Media")

  // (gallery removed) — kept only active filter state and articles

  const filteredArticles =
    activeFilter === "All Media"
      ? mediaArticles
      : mediaArticles.filter((article) => article.category === activeFilter)

  return (
    <>

      <main className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="py-24 px-6 md:px-12 border-b border-neutral-200 bg-primary text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light">Media & Updates</h1>
            <p className="text-xl mt-6 max-w-3xl">
              Stay informed with the latest news, technical insights, and success stories from Prompt
              Consultants and the industrial pump industry.
            </p>
          </div>
        </section>

        {/* Simple Gallery: 2 rows x 4 columns (8 images) - square thumbnails */}
        <section className="py-12 px-6 md:px-12">
          <div className="max-w-[90%] mx-auto">
            <h2 className="text-3xl md:text-4xl font-light mb-6">Gallery</h2>

            {/* 
                Updates:
                1. bg-white (was bg-primary)
                2. gap-2 (approx 8px, increased from gap-1)
                3. minmax(120px, auto) (reduced from 150px to save height)
            */}
            <div className="bg-white border border-white grid grid-cols-2 md:grid-cols-6 gap-2 overflow-hidden auto-rows-[minmax(120px,auto)] grid-flow-dense">
              {mediaArticles2.map((item, idx) => {
                // Bento Grid Pattern (18 items) - 6 Columns
                // We want a true bento feel with variable heights (Tall items) and widths (Wide items).
                // To keep total height low, we use a smaller base row height (120px).

                let spanClass = "col-span-1 row-span-1"
                let aspectClass = "aspect-square"

                // Pattern Logic:
                // Mix of Wide (2x1) and Tall (1x2) items to create visual interest.

                if (idx === 2 || idx === 8 || idx === 14 || idx === 16) {
                  spanClass = "col-span-2 row-span-1"
                  aspectClass = "aspect-[2/1]" // Wide
                } else if (idx === 5 || idx === 11) {
                  spanClass = "col-span-1 row-span-2"
                  aspectClass = "aspect-[1/2]" // Tall
                }

                // Mobile Overrides (2 cols)
                // Wide items (2x1) -> col-span-2
                // Tall items (1x2) -> col-span-1 row-span-2 (keep tallness if possible, or reset)
                // Let's keep tallness on mobile for bento feel, but ensure flow is good.

                const isWide = idx === 2 || idx === 8 || idx === 14 || idx === 16
                const isTall = idx === 5 || idx === 11

                let mobileClass = "col-span-1"
                if (isWide) mobileClass = "col-span-2"
                // Tall items stay col-span-1 on mobile, just taller.

                // Grid Item Wrapper Class (Direct child of grid)
                const gridItemClass = `relative w-full overflow-hidden bg-white transition-all duration-300 hover:shadow-md ${mobileClass} md:${spanClass} ${aspectClass}`

                return (
                  <div key={idx} className={gridItemClass}>
                    <ScrollReveal className="w-full h-full">
                      <div className="w-full h-full">
                        <ParallaxZoomImage
                          src={item.image}
                          alt={item.title}
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          loading="eager"
                          priority={true}
                        />
                      </div>
                    </ScrollReveal>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="flex gap-12">
            {/* Sidebar Filter */}
            <aside className="w-64 shrink-0 sticky top-24 self-start hidden lg:block">
              <nav>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => setActiveFilter(category)}
                        className={`text-left w-full py-2 text-sm transition-colors ${activeFilter === category
                          ? "text-neutral-900 font-medium"
                          : "text-neutral-500 hover:text-neutral-900"
                          }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Mobile Filter */}
            <div className="lg:hidden w-full mb-8">
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Articles Grid */}
            <div className="flex-1">
              <div className="grid md:grid-cols-2 gap-8">
                {filteredArticles.map((article, index) => (
                  <ScrollReveal key={index} delay={index * 50}>
                    <article className="group cursor-pointer">
                      <div className="relative aspect-16/10 bg-neutral-100 mb-4 overflow-hidden">
                        <ParallaxZoomImage
                          src={article.image}
                          alt={article.title}
                          className="group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (min-width: 641px) 50vw"
                          loading="lazy"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs uppercase tracking-wider text-neutral-500">
                          {article.category}
                        </div>
                        <h2 className="text-2xl font-light leading-tight group-hover:opacity-70 transition-opacity">
                          {article.title}
                        </h2>
                        <p className="text-sm text-neutral-500">{article.date}</p>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-neutral-500">No articles found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233]">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl text-white font-light mb-6">Stay Updated</h2>
              <p className="text-lg text-white mb-8">
                Subscribe to receive technical insights, industry updates, and company news directly to your
                inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto ">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-3 border border-neutral-300 flex-1 text-white"
                />
                <AnimatedButton variant="fluid">
                  Subscribe
                </AnimatedButton>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

    </>
  )
}
