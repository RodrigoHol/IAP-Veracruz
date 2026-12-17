import { PUBLIC_ROUTES, SITE_URL, buildCanonicalUrl } from './seo.js'

export const INDEXNOW_KEY = '7a1737c4e9b24f81a6d03e5f8c91b4e2'
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
export const INDEXNOW_KEY_FILE = `${INDEXNOW_KEY}.txt`
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY_FILE}`

/**
 * Construye el payload estándar de IndexNow para todas las rutas públicas canónicas.
 */
export const buildIndexNowPayload = () => ({
  host: new URL(SITE_URL).host,
  key: INDEXNOW_KEY,
  keyLocation: INDEXNOW_KEY_LOCATION,
  urlList: PUBLIC_ROUTES.map((routePath) => buildCanonicalUrl(routePath)),
})
