import { seoMetadata } from '@/data/seoMetadata'

export default function robots() {
  const baseUrl = seoMetadata.site.url

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/_next/', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}