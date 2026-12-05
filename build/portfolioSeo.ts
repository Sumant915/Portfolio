import type { HtmlTagDescriptor, Plugin } from 'vite'
import { identity } from '../src/data/identity.ts'

const title = `${identity.name} | AI/ML Engineering Portfolio`
const description = "Explore Sumantra Singh's AI and machine learning portfolio, with FreightIQ, RenewalIQ, StudyMate AI, and student project experience in ML, backend development, and data engineering."
const preview = 'social-preview.jpg'
const previewAlt = 'Sumantra Singh, AI/ML Engineering Portfolio, with ivory and coral lettering and an abstract data transformation drawing.'
const reservedDomain = /(^|\.)(localhost|test|invalid|example|local|onion)$|(^|\.)example\.(com|org|net)$/i

export function readSiteUrl(value: string | undefined) {
  if (!value?.trim()) return null

  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    throw new Error('PORTFOLIO_SITE_URL must be the final public HTTPS URL.')
  }

  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash
    || !url.hostname.includes('.') || reservedDomain.test(url.hostname.replace(/\.$/, ''))
    || /^\d+(?:\.\d+){3}$/.test(url.hostname)) {
    throw new Error('PORTFOLIO_SITE_URL must be a public HTTPS domain or deployment path without a query or fragment.')
  }

  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

export function portfolioSeo(site: URL | null): Plugin {
  const base = site?.href ?? ''
  const previewUrl = site ? new URL(preview, site).href : `/${preview}`
  const personId = `${base}#person`
  const websiteId = `${base}#website`
  const pageId = `${base}#profile`
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: identity.name,
        sameAs: identity.socials.map(({ href }) => href),
        knowsAbout: ['Machine learning', 'Generative AI', 'Backend engineering', 'Data engineering'],
        affiliation: { '@type': 'CollegeOrUniversity', name: identity.education.institution },
        description: `AI and machine learning undergraduate at ${identity.education.institution}.`,
        ...(site ? { url: base } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: title,
        description,
        inLanguage: 'en',
        ...(site ? { url: base } : {}),
      },
      {
        '@type': 'ProfilePage',
        '@id': pageId,
        name: title,
        description,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        ...(site ? { url: base } : {}),
      },
    ],
  }

  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        { tag: 'meta', attrs: { name: 'description', content: description } },
        { tag: 'meta', attrs: { name: 'robots', content: site ? 'index, follow' : 'noindex, follow' } },
        ...Object.entries({
          'og:title': title, 'og:description': description, 'og:type': 'website', 'og:image': previewUrl,
          'og:image:width': '1200', 'og:image:height': '630', 'og:image:type': 'image/jpeg', 'og:image:alt': previewAlt,
          ...(site ? { 'og:url': base } : {}),
        }).map(([property, content]) => ({ tag: 'meta', attrs: { property, content } })),
        ...Object.entries({
          'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description,
          'twitter:image': previewUrl, 'twitter:image:alt': previewAlt,
        }).map(([name, content]) => ({ tag: 'meta', attrs: { name, content } })),
        ...(site ? [{ tag: 'link', attrs: { rel: 'canonical', href: base } }] : []),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(structuredData).replaceAll('<', '\\u003c') },
      ]
      return tags.map((tag) => ({ ...tag, injectTo: 'head' }))
    },
    generateBundle() {
      const sitemapUrl = site ? new URL('sitemap.xml', site).href : null
      this.emitFile({
        type: 'asset', fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${sitemapUrl ? `\nSitemap: ${sitemapUrl}\n` : ''}`,
      })
      if (site) {
        const xmlUrl = base.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${xmlUrl}</loc></url>\n</urlset>\n`,
        })
      }
    },
  }
}
