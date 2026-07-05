import MediaPageClient from "./MediaPageClient"

export const metadata = {
  title: "Media & Updates | Latest News and Insights - Prompt Consultants",
  description: "Stay informed with the latest news, technical insights, and success stories from Prompt Consultants and the industrial pump industry.",
  keywords: ["industrial news", "pump industry updates", "technical articles", "client success stories", "company news", "industrial insights", "Prompt Consultants media"],
  openGraph: {
    title: "Media & Updates | Latest News and Insights - Prompt Consultants",
    description: "Stay informed with the latest news, technical insights, and success stories from Prompt Consultants and the industrial pump industry.",
    type: "website",
  },
}

export default function MediaPage() {
  return <MediaPageClient />
}
