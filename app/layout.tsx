import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ScrollToTop } from "@/components/scroll-to-top"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ScrollProgress } from "@/components/scroll-progress"
import { PageTransition } from "@/components/page-transition"
import { Preloader } from "@/components/preloader"
import { CustomCursor } from "@/components/custom-cursor"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import "./globals.css"

export const metadata: Metadata = {
    title: "Prompt Consultants | Boiler Feed Pump Specialists | Pune, India",
    description: "24/7 emergency boiler feed pump maintenance, spare parts & consultancy services. Serving Ultra Tech Cement, JSW Steels & major industries across India since 2014.",
    keywords: "boiler feed pump, BFP maintenance, industrial pump service, Pune, KSB parts, Sulzer pumps, emergency pump repair, energy audit, condition monitoring",
    authors: [{ name: "Prompt Consultants" }],
    generator: "Next.js",
    openGraph: {
        title: "Prompt Consultants - India's Leading Boiler Feed Pump Specialists",
        description: "Expert maintenance, 24/7 emergency service, premium spare parts",
        url: "https://www.promptconsultants.in",
        type: "website",
        locale: "en_IN",
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
                <Preloader />
                <CustomCursor />
                <SiteHeader />
                <ScrollProgress />
                <PageTransition>
                    <SmoothScroll>
                        <ScrollToTop />
                        <Suspense fallback={null}>
                            {children}
                            <Analytics />
                        </Suspense>
                        <SiteFooter />
                    </SmoothScroll>
                </PageTransition>
            </body>
        </html>
    )
}
