import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: "https://caiochagas.dev",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://caiochagas.dev/pt",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
