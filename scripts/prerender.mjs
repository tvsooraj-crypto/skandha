import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { seoPages, pageUrl, safeJsonLd, siteOrigin } from '../src/data/seo.js'

const dist = join(process.cwd(), 'dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function headFor(page) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const url = pageUrl(page)
  const image = `${siteOrigin}${page.image}`
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:site_name" content="Skandha Holidays" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script id="site-structured-data" type="application/ld+json">${safeJsonLd(page)}</script>`,
  ].join('\n    ')
}

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  for (const page of seoPages) {
    const content = renderToString(
      createElement(StrictMode, null, createElement(StaticRouter, { location: page.path }, createElement(App))),
    )
    const html = template
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/<meta name="description"[^>]*>/, '')
      .replace('</head>', `    ${headFor(page)}\n  </head>`)
    if (!html.includes(`rel="canonical" href="${pageUrl(page)}"`)) throw new Error(`Missing SEO head for ${page.path}`)
    const target = join(dist, page.path === '/' ? 'index.html' : `${page.path.slice(1)}index.html`)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, html)
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${seoPages.map(page => `  <url><loc>${pageUrl(page)}</loc></url>`).join('\n')}\n</urlset>\n`
  await writeFile(join(dist, 'sitemap.xml'), sitemap)
  console.log(`Prerendered ${seoPages.length} pages and sitemap.xml`)
} finally {
  await server.close()
}
