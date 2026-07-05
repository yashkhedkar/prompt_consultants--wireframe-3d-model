import ClientsPageClient from "./ClientsPageClient"

export const metadata = {
  title: "Our Clients | Trusted Industrial Partners - Prompt Consultants",
  description: "Trusted by India's leading industrial giants across cement, steel, power, and chemical sectors. Our commitment to operational excellence has earned us long-term partnerships with over 50 major facilities nationwide.",
  keywords: ["industrial clients", "cement industry", "steel industry", "power generation", "chemical plants", "industrial partnerships", "Prompt Consultants clients"],
  openGraph: {
    title: "Our Clients | Trusted Industrial Partners - Prompt Consultants",
    description: "Trusted by India's leading industrial giants across cement, steel, power, and chemical sectors. Our commitment to operational excellence has earned us long-term partnerships with over 50 major facilities nationwide.",
    type: "website",
  },
}

export default function ClientsPage() {
  return <ClientsPageClient />
}
