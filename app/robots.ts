import { MetadataRoute } from 'next'
import { siteOrigin } from './site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  }
}
