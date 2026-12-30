import type { MetadataRoute } from 'next'

const baseUrl = 'https://lumonexa.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/brand`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/games`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/games/engine`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/games/racing`, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
