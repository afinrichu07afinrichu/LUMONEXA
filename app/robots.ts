import type { MetadataRoute } from 'next'

const productionHost = 'lumonexa.vercel.app'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/account/'],
    },
    sitemap: `https://${productionHost}/sitemap.xml`,
  }
}
