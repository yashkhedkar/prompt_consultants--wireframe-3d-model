

import Link from "next/link"

export default function NotFound() {
  return (
    <>

      <main className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - 404 message */}
            <div>
              <div className="text-[200px] md:text-[300px] font-light leading-none text-muted/20 select-none">404</div>
            </div>

            {/* Right side - Content */}
            <div>
              <h1 className="text-3xl md:text-4xl font-light mb-6">Page Not Found</h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Oops! The page you're looking for isn't here. Let's get you back on track.
              </p>
              <Link
                href="/"
                className="inline-block bg-primary text-white px-8 py-4 text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                Go back to homepage
              </Link>
            </div>
          </div>

          {/* Decorative images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 opacity-50">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src="/images/agricultural-silos-building-exterior.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src="/images/detail-shot-machinery.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src="/images/engineer-refinery-inspection-safety.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </main>

    </>
  )
}
