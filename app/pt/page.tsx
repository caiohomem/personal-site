import type { Metadata } from "next"
import { HomeContent } from "@/components/HomeContent"
import { Navbar } from "@/components/Navbar"
import { SitePreferencesProvider } from "@/components/site-preferences"
import { contactLinks } from "@/lib/data"

export const metadata: Metadata = {
  title: "Caio Chagas | Principal .NET Developer e AI Engineering",
  description:
    "Principal .NET Developer e Backend Tech Lead focado em AI Engineering, sistemas agentic, automacao para desenvolvedores, C#/.NET, Azure e agentes autonomos de codificacao.",
  alternates: {
    canonical: "https://www.caiochagas.site/pt",
    languages: {
      en: "https://www.caiochagas.site",
      pt: "https://www.caiochagas.site/pt",
      "x-default": "https://www.caiochagas.site",
    },
  },
  openGraph: {
    url: "https://www.caiochagas.site/pt",
    locale: "pt_PT",
    alternateLocale: "en_US",
    title: "Caio Chagas | Principal .NET Developer e AI Engineering",
    description:
      "Principal .NET Developer e Backend Tech Lead focado em AI Engineering, sistemas agentic e automacao para desenvolvedores.",
  },
  twitter: {
    title: "Caio Chagas | Principal .NET Developer e AI Engineering",
    description:
      "Principal .NET Developer e Backend Tech Lead focado em AI Engineering, sistemas agentic e automacao para desenvolvedores.",
  },
}

export default function PortuguesePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Caio Chagas",
      jobTitle: "Principal .NET Developer e AI Engineering Builder",
      url: "https://www.caiochagas.site/pt",
      sameAs: [contactLinks.github, contactLinks.linkedin],
      description:
        "Principal .NET Developer, Backend Tech Lead e AI Engineering builder focado em sistemas agentic e automacao para desenvolvedores.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Caio Chagas",
      url: "https://www.caiochagas.site",
      inLanguage: "pt-PT",
    },
  ]

  return (
    <SitePreferencesProvider initialLocale="pt">
      <Navbar />
      <HomeContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </SitePreferencesProvider>
  )
}
