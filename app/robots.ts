import type { MetadataRoute } from 'next'

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'pixblix.vercel.app'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/account/', '/downloads/'],
    },
    sitemap: `https://${productionHost}/sitemap.xml`,
  }
}
