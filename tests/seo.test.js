import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_FILE,
  INDEXNOW_KEY_LOCATION,
  buildIndexNowPayload,
} from '../src/utils/indexnow.js'
import {
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  getRouteSeo,
  PUBLIC_ROUTES,
  SITE_URL,
} from '../src/utils/seo.js'

const publicDir = resolve(process.cwd(), 'public')

test('public/robots.txt permite el rastreo completo y declara el sitemap canónico', () => {
  const robotsPath = resolve(publicDir, 'robots.txt')
  assert.equal(existsSync(robotsPath), true)

  const content = readFileSync(robotsPath, 'utf8')
  assert.ok(content.includes('User-agent: *'))
  assert.ok(content.includes('Allow: /'))
  assert.ok(content.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
})

test('public/sitemap.xml contiene las 9 rutas públicas canónicas sin duplicados', () => {
  const sitemapPath = resolve(publicDir, 'sitemap.xml')
  assert.equal(existsSync(sitemapPath), true)

  const content = readFileSync(sitemapPath, 'utf8')
  const locs = [...content.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])

  assert.equal(locs.length, PUBLIC_ROUTES.length)
  assert.equal(new Set(locs).size, PUBLIC_ROUTES.length)

  for (const routePath of PUBLIC_ROUTES) {
    const expectedUrl = buildCanonicalUrl(routePath)
    assert.ok(locs.includes(expectedUrl), `Falta en sitemap.xml: ${expectedUrl}`)
  }
})

test('La imagen Open Graph institucional existe en public/images/og-iap-veracruz.jpg', () => {
  const ogImagePath = resolve(publicDir, 'images/og-iap-veracruz.jpg')
  assert.equal(existsSync(ogImagePath), true, 'Falta public/images/og-iap-veracruz.jpg')
  assert.ok(statSync(ogImagePath).size > 10_000, 'La imagen OG parece vacía o corrupta')
})

test('index.html incluye canonical, Open Graph, Twitter Cards y JSON-LD EducationalOrganization válido', () => {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')

  assert.ok(html.includes(`<link rel="canonical" href="${SITE_URL}/" />`))
  assert.ok(html.includes('property="og:type" content="website"'))
  assert.ok(html.includes('property="og:locale" content="es_MX"'))
  assert.ok(html.includes(`property="og:image" content="${SITE_URL}/images/og-iap-veracruz.jpg"`))
  assert.ok(html.includes('property="og:image:width" content="1200"'))
  assert.ok(html.includes('property="og:image:height" content="630"'))
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'))

  const jsonLdMatch = html.match(/<script id="org-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(jsonLdMatch, 'Falta JSON-LD de organización en index.html')

  const parsed = JSON.parse(jsonLdMatch[1])
  assert.deepEqual(parsed, buildOrganizationJsonLd())

  const org = parsed['@graph'].find((node) => node['@type'] === 'EducationalOrganization')
  const website = parsed['@graph'].find((node) => node['@type'] === 'WebSite')
  assert.equal(org.name, 'Instituto de Administración Pública del Estado de Veracruz, A.C.')
  assert.equal(org.url, `${SITE_URL}/`)
  assert.equal(website?.url, `${SITE_URL}/`)
  assert.deepEqual(org.alternateName, ['IAP Veracruz', 'IAP'])
  assert.equal(org.foundingDate, '1973')
  assert.equal(org.telephone, '+52-228-237-0893')
  assert.equal(org.address.postalCode, '91097')
  assert.equal(org.sameAs.length, 4)
})

test('getRouteSeo genera títulos, descripciones, canonicals y JSON-LD académicos por ruta', () => {
  const routeInputs = [
    { name: 'home' },
    { name: 'about' },
    { name: 'professionalization' },
    { name: 'program-detail', params: { slug: 'maestrias' } },
    { name: 'program-detail', params: { slug: 'doctorado' } },
    { name: 'program-detail', params: { slug: 'diplomados' } },
    { name: 'program-detail', params: { slug: 'microcredenciales' } },
    { name: 'acervo' },
    { name: 'contact' },
  ]

  const titles = new Set()
  const descriptions = new Set()

  for (const route of routeInputs) {
    const seo = getRouteSeo(route)
    assert.ok(seo.title.length >= 20, `Título demasiado corto para ${route.name}`)
    assert.ok(
      seo.title.length <= 65,
      `Título demasiado largo para ${route.name} (${seo.title.length} caracteres)`,
    )
    assert.ok(seo.description.length >= 80, `Descripción demasiado corta para ${route.name}`)
    assert.ok(seo.canonicalUrl?.startsWith(SITE_URL))
    assert.equal(seo.robots, 'index, follow')
    titles.add(seo.title)
    descriptions.add(seo.description)
  }

  assert.equal(titles.size, routeInputs.length, 'Cada ruta pública debe tener un título único')
  assert.equal(descriptions.size, routeInputs.length, 'Cada ruta pública debe tener una descripción única')

  for (const slug of ['maestrias', 'doctorado']) {
    const seo = getRouteSeo({ name: 'program-detail', params: { slug } })
    const programNode = seo.structuredData?.['@graph']?.find(
      (node) => Array.isArray(node['@type']) && node['@type'].includes('EducationalOccupationalProgram'),
    )
    assert.ok(programNode, `Falta EducationalOccupationalProgram en ${slug}`)
    assert.ok(programNode['@type'].includes('Course'))
    assert.equal(programNode.provider['@id'], `${SITE_URL}/#organization`)
  }

  assert.equal(getRouteSeo({ name: 'acervo' }).canonicalUrl, `${SITE_URL}/acervo`)

  const homeSeo = getRouteSeo({ name: 'home' })
  const homeWebPage = homeSeo.structuredData?.['@graph']?.find((node) => node['@type'] === 'WebPage')
  assert.equal(homeWebPage?.url, `${SITE_URL}/`)

  const notFoundSeo = getRouteSeo({ name: 'not-found' })
  assert.equal(notFoundSeo.robots, 'noindex, follow')
  assert.equal(notFoundSeo.canonicalUrl, null)
})

test('IndexNow cuenta con archivo de clave válido en public/ y payload completo para rutas canónicas', () => {
  const keyFilePath = resolve(publicDir, INDEXNOW_KEY_FILE)
  assert.equal(existsSync(keyFilePath), true, `Falta public/${INDEXNOW_KEY_FILE}`)
  assert.equal(readFileSync(keyFilePath, 'utf8').trim(), INDEXNOW_KEY)

  const payload = buildIndexNowPayload()
  assert.equal(payload.host, 'iapveracruz.edu.mx')
  assert.equal(payload.key, INDEXNOW_KEY)
  assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION)
  assert.equal(payload.urlList.length, PUBLIC_ROUTES.length)
  assert.equal(new Set(payload.urlList).size, PUBLIC_ROUTES.length)
  assert.ok(payload.urlList.includes(`${SITE_URL}/`))
})
