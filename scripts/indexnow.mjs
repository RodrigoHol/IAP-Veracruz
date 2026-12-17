import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  buildIndexNowPayload,
} from '../src/utils/indexnow.js'
import { SITE_URL } from '../src/utils/seo.js'

const args = new Set(process.argv.slice(2))
const isDryRun = args.has('--dry-run')
const skipPreflight = args.has('--skip-preflight')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const fetchWithRetry = async (url, options = {}, attempts = 2) => {
  let lastError = null
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(10_000),
      })
      if (response.ok || attempt === attempts) {
        return response
      }
      lastError = new Error(`HTTP ${response.status} en ${url}`)
    } catch (error) {
      lastError = error
      if (attempt === attempts) throw lastError
    }
    await sleep(1500)
  }
  throw lastError
}

const runPreflight = async () => {
  const rootUrl = `${SITE_URL}/`
  const rootResponse = await fetchWithRetry(rootUrl, { method: 'GET' }, 2)
  if (rootResponse.status !== 200) {
    throw new Error(
      `La portada ${rootUrl} respondió HTTP ${rootResponse.status} en lugar de 200. Verifica que la rama main esté desplegada en Hostinger antes de notificar a IndexNow.`,
    )
  }

  const keyResponse = await fetchWithRetry(INDEXNOW_KEY_LOCATION, { method: 'GET' }, 2)
  if (keyResponse.status !== 200) {
    throw new Error(
      `El archivo de clave ${INDEXNOW_KEY_LOCATION} respondió HTTP ${keyResponse.status}. Despliega primero la versión que incluye public/${INDEXNOW_KEY}.txt.`,
    )
  }

  const keyBody = (await keyResponse.text()).trim()
  if (keyBody !== INDEXNOW_KEY) {
    throw new Error(
      `El contenido de ${INDEXNOW_KEY_LOCATION} no coincide con la clave esperada de IndexNow.`,
    )
  }
}

const run = async () => {
  const payload = buildIndexNowPayload()

  if (isDryRun) {
    console.log(JSON.stringify(payload, null, 2))
    return
  }

  if (!skipPreflight) {
    await runPreflight()
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  })

  if (response.status === 200 || response.status === 202) {
    console.log(
      `IndexNow aceptó ${payload.urlList.length} URLs de ${payload.host} (HTTP ${response.status}).`,
    )
    return
  }

  const body = await response.text()
  throw new Error(`IndexNow respondió HTTP ${response.status}: ${body || 'sin detalle'}`)
}

run().catch((error) => {
  console.error(`Error en IndexNow: ${error.message}`)
  process.exit(1)
})
