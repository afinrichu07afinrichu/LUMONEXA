import type { MetadataRoute } from 'next'

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'lumonexa.vercel.app'
const baseUrl = `https://${productionHost}`

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedAt = new Date()
  return [
    { url: baseUrl, lastModified: updatedAt, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/games`, lastModified: updatedAt, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/games/engine`, lastModified: updatedAt, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/games/racing`, lastModified: updatedAt, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
