import { HomeContent } from "@/components/HomeContent"
import { Navbar } from "@/components/Navbar"
import { contactLinks } from "@/lib/data"

export default function Page() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Caio Chagas",
      jobTitle: "Principal .NET Developer and AI Engineering Builder",
      url: "https://caiochagas.dev",
      sameAs: [contactLinks.github, contactLinks.linkedin],
      description:
        "Principal .NET Developer, Backend Tech Lead and AI Engineering builder focused on agentic systems and developer automation.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Caio Chagas",
      url: "https://caiochagas.dev",
    },
  ]

  return (
    <>
      <Navbar />
      <HomeContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}
