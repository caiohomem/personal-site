import type { Metadata } from "next"
import { HomeContent } from "@/components/HomeContent"
import { Navbar } from "@/components/Navbar"
import { SitePreferencesProvider } from "@/components/site-preferences"
import { contactLinks } from "@/lib/data"

export const metadata: Metadata = {
  title: "Caio Chagas | Principal .NET Developer & AI Engineering Builder",
  description:
    "Principal .NET Developer and Backend Tech Lead focused on AI Engineering, agentic systems, developer automation, C#/.NET, Azure and autonomous coding agents.",
  alternates: {
    canonical: "https://www.caiochagas.site",
    languages: {
      en: "https://www.caiochagas.site",
      pt: "https://www.caiochagas.site/pt",
      "x-default": "https://www.caiochagas.site",
    },
  },
  openGraph: {
    url: "https://www.caiochagas.site",
    locale: "en_US",
    alternateLocale: "pt_PT",
  },
  twitter: {
    title: "Caio Chagas | Principal .NET Developer & AI Engineering Builder",
    description:
      "Principal .NET Developer and Backend Tech Lead focused on AI Engineering, agentic systems and developer automation.",
  },
}

export default function Page() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Caio Chagas",
      jobTitle: "Principal .NET Developer and AI Engineering Builder",
      url: "https://www.caiochagas.site",
      sameAs: [contactLinks.github, contactLinks.linkedin],
      description:
        "Principal .NET Developer, Backend Tech Lead and AI Engineering builder focused on agentic systems and developer automation.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Caio Chagas",
      url: "https://www.caiochagas.site",
    },
  ]

  return (
    <SitePreferencesProvider initialLocale="en">
      <Navbar />
      <HomeContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </SitePreferencesProvider>
  )
}
