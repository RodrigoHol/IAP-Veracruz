import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { PUBLIC_ROUTES, SITE_URL } from '../src/utils/seo.js'

const rootDir = process.cwd()
const distDir = resolve(rootDir, 'dist')
const ssrDir = resolve(rootDir, 'dist-ssr')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const replaceOrInsertMeta = (html, pattern, replacement) =>
  pattern.test(html) ? html.replace(pattern, replacement) : html.replace('</head>', `    ${replacement}\n  </head>`)

const injectRouteHtml = (template, { html: appHtml, seo }) => {
  let output = template.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)

  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
  )

  if (seo.canonicalUrl) {
    output = replaceOrInsertMeta(
      output,
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    )
  } else {
    output = output.replace(/\s*<link\s+rel="canonical"[\s\S]*?\/>/, '')
  }

  output = replaceOrInsertMeta(
    output,
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
  )
  if (seo.canonicalUrl) {
    output = replaceOrInsertMeta(
      output,
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
    )
  } else {
    output = output.replace(/\s*<meta\s+property="og:url"[\s\S]*?\/>/, '')
  }
  output = replaceOrInsertMeta(
    output,
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
  )

  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  )
  output = replaceOrInsertMeta(
    output,
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
  )

  if (seo.structuredData) {
    const jsonLd = JSON.stringify(seo.structuredData).replaceAll('<', '\\u003c')
    const scriptTag = `<script id="route-structured-data" type="application/ld+json">${jsonLd}</script>`
    output = output.replace('</head>', `    ${scriptTag}\n  </head>`)
  }

  return output
}

const getOutputPath = (routePath) => {
  if (routePath === '/') return resolve(distDir, 'index.html')
  if (routePath === '/404') return resolve(distDir, '404.html')
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  return resolve(distDir, '_pages', `${clean}.html`)
}

const run = async () => {
  const templatePath = resolve(distDir, 'index.html')
  const template = readFileSync(templatePath, 'utf8')
  const entryPath = resolve(ssrDir, 'entry-server.js')
  const { renderRoute } = await import(pathToFileURL(entryPath).href)

  const routesToRender = [...PUBLIC_ROUTES, '/404']

  for (const routePath of routesToRender) {
    const rendered = await renderRoute(routePath)
    const html = injectRouteHtml(template, rendered)
    const outPath = getOutputPath(routePath)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, html, 'utf8')
  }

  rmSync(ssrDir, { recursive: true, force: true })
  console.log(`Pre-renderizadas ${routesToRender.length} rutas estáticas en dist/`)
}

run().catch((error) => {
  rmSync(ssrDir, { recursive: true, force: true })
  console.error('Error durante el pre-renderizado:', error)
  process.exit(1)
})
