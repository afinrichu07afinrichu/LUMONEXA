import type { MetadataRoute } from 'next'

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'pixblix.vercel.app'
const baseUrl = `https://${productionHost}`

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/games`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/games/engine`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/games/racing`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
