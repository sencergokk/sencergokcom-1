import type { MetadataRoute } from "next"
import { getBlogPosts } from "@/services/blog"
import { siteUrl } from "@/lib/site-config"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/kpssgoprivacypolicy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.25 },
    { url: `${siteUrl}/yds-app-gizlilik-politikasi`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.25 },
    {
      url: `${siteUrl}/iki-tarih-arasi-fark-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/yas-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/kalan-gun-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/vucut-kitle-indeksi-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/kdv-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/faiz-hesaplama`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  try {
    const blogPosts = await getBlogPosts()
    const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.fields.slug}`,
      lastModified: new Date(post.sys.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }))

    return [...staticPages, ...blogPages]
  } catch (error) {
    console.error("Error generating sitemap:", error)
    return staticPages
  }
}
