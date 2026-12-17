import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import { councilOfficers, councilPresident, councilVocals } from '../src/data/council.js'
import { archivedCurricula } from '../src/data/curriculaArchive.js'
import {
  acervoSections,
  admissionsNotices,
  facilities,
  heroSlides,
  homeAcervoMedia,
  revistaConvocatoria,
  sectionBanners,
} from '../src/data/institution.js'
import { getProgramBySlug, programs } from '../src/data/programs.js'
import { officialChannels, siteInfo, socialLinks } from '../src/data/site.js'
import { getCycleHours, getTotalSubjects } from '../src/utils/curriculum.js'
import { sanitizeExternalUrl } from '../src/utils/security.js'
import { WHATSAPP_NUMBER, buildWhatsAppUrl, getWhatsAppContext, resolveComposerWhatsAppUrl } from '../src/utils/whatsapp.js'
import {
  MAESTRIA_PROMO,
  markPromoBannerDismissed,
  markPromoModalSeen,
  shouldShowPromoBanner,
  shouldShowPromoModal,
} from '../src/utils/promo.js'

const publicDir = resolve(process.cwd(), 'public')

test('Los programas tienen slugs únicos y getProgramBySlug valida entradas correctamente', () => {
  const slugs = programs.map((program) => program.slug)
  assert.equal(new Set(slugs).size, slugs.length)

  assert.equal(getProgramBySlug('maestrias')?.title, 'Maestría en Administración Pública')
  assert.equal(getProgramBySlug('doctorado')?.title, 'Doctorado en Administración Pública')
  assert.equal(getProgramBySlug('microcredenciales')?.title, 'Microcredenciales y cursos')
  assert.equal(getProgramBySlug('inexistente'), undefined)
  assert.equal(getProgramBySlug(null), undefined)
  assert.equal(getProgramBySlug({}), undefined)
})

test('Diplomado 2027 (100 h) y los 6 cursos en materia electoral (sin duración) cumplen las reglas de la Fase 2', () => {
  const diplomados = getProgramBySlug('diplomados')
  assert.equal(diplomados.availability, 'available')
  assert.match(diplomados.duration, /100 (?:y|a) 120 horas/)
  assert.equal(diplomados.offerings.length, 1)
  assert.equal(diplomados.offerings[0].title, 'Diplomado en Estrategia Electoral y Campañas 2027')
  assert.equal(diplomados.offerings[0].duration, '100 horas')
  assert.ok(sanitizeExternalUrl(buildWhatsAppUrl(diplomados.offerings[0].whatsappMessage)))

  const microcredenciales = getProgramBySlug('microcredenciales')
  assert.equal(microcredenciales.title, 'Microcredenciales y cursos')
  assert.equal(microcredenciales.hideDuration, true)
  assert.equal(microcredenciales.duration, null)
  assert.deepEqual(
    microcredenciales.offerings.map((item) => item.title),
    [
      'Comunicación política e IA para campañas',
      'Derecho electoral',
      'Fiscalización y gastos de campaña',
      'Operación electoral y estructura electoral',
      'Encuestas, opinión pública y análisis electoral',
      'Mapeo y geografía electoral',
    ],
  )

  for (const course of microcredenciales.offerings) {
    assert.equal(course.duration, undefined, `El curso no debe incluir duración: ${course.title}`)
    assert.ok(sanitizeExternalUrl(buildWhatsAppUrl(course.whatsappMessage)))
  }
})

test('Los posgrados tienen oculta la tira pública de materias y no se expone en el catálogo público', () => {
  const doctorado = getProgramBySlug('doctorado')
  const maestria = getProgramBySlug('maestrias')

  assert.equal(doctorado.showCurriculum, false)
  assert.equal(maestria.showCurriculum, false)
  assert.equal(doctorado.cycles.length, 0)
  assert.equal(maestria.cycles.length, 0)
  assert.equal(doctorado.cycleCount, archivedCurricula.doctorado.cycles.length)
  assert.equal(doctorado.subjectCount, getTotalSubjects(archivedCurricula.doctorado.cycles))
  assert.equal(maestria.cycleCount, archivedCurricula.maestrias.cycles.length)
  assert.equal(maestria.subjectCount, getTotalSubjects(archivedCurricula.maestrias.cycles))

  for (const program of [doctorado, maestria]) {
    assert.equal(typeof program.admissionProfile, 'string')
    assert.equal(typeof program.graduateProfile, 'string')
    assert.ok(program.admissionProfile.length >= 150 && program.admissionProfile.length <= 260)
    assert.ok(program.graduateProfile.length >= 150 && program.graduateProfile.length <= 260)
    assert.ok(Math.abs(program.admissionProfile.length - program.graduateProfile.length) <= 30)
  }
})

test('Las sumas reales de horas HD/HI y total de materias coinciden con curriculumTotals', () => {
  const doctorado = archivedCurricula.doctorado
  const maestria = archivedCurricula.maestrias

  assert.equal(getTotalSubjects(doctorado.cycles), 12)
  assert.equal(getTotalSubjects(maestria.cycles), 18)

  for (const [slug, program] of Object.entries({ doctorado, maestrias: maestria })) {
    const computed = program.cycles.reduce(
      (acc, cycle) => {
        const cycleHours = getCycleHours(cycle)
        return {
          hd: acc.hd + cycleHours.hd,
          hi: acc.hi + cycleHours.hi,
        }
      },
      { hd: 0, hi: 0 },
    )

    assert.equal(computed.hd, program.curriculumTotals.hoursWithInstructor, `${slug} HD`)
    assert.equal(computed.hi, program.curriculumTotals.independentHours, `${slug} HI`)
  }
})

test('La URL de Material Symbols Outlined mantiene icon_names ordenados alfabéticamente', () => {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
  const match = html.match(/icon_names=([^&"]+)/)
  assert.ok(match, 'Falta parámetro icon_names en index.html')

  const names = match[1].split(',')
  assert.ok(names.length >= 25)
  assert.deepEqual(names, [...names].sort())
})

test('Todas las imágenes referenciadas en los datos existen en public/ y usan formato .webp', () => {
  const imagePaths = [
    ...programs.map((program) => program.image),
    ...programs.map((program) => program.bannerImage),
    ...Object.values(sectionBanners),
    ...heroSlides.map((slide) => slide.image),
    ...facilities.map((facility) => facility.image),
    ...admissionsNotices.filter((notice) => notice.bannerImage).map((notice) => notice.bannerImage),
    MAESTRIA_PROMO.flyerImage,
    homeAcervoMedia.image,
    'images/sello-53-anos.webp',
  ]

  for (const relativePath of imagePaths) {
    assert.equal(relativePath.endsWith('.webp'), true, `La imagen debe ser .webp: ${relativePath}`)
    assert.equal(existsSync(resolve(publicDir, relativePath)), true, `Falta imagen: ${relativePath}`)
  }
})

test('Consejo Directivo conserva los cargos institucionales solicitados', () => {
  assert.equal(councilPresident.role, 'Presidenta')
  assert.deepEqual(
    councilOfficers.map((officer) => officer.role),
    ['Vicepresidente', 'Tesorero', 'Secretario Ejecutivo'],
  )
  assert.ok(councilVocals.length >= 1)
  assert.equal(councilVocals.every((vocal) => vocal.role === 'Vocal'), true)
})

test('Las URLs externas configuradas en site.js pasan la política de seguridad', () => {
  assert.ok(sanitizeExternalUrl(siteInfo.mapsDirectionsUrl))
  assert.ok(sanitizeExternalUrl(siteInfo.mapsEmbedUrl))
  assert.ok(sanitizeExternalUrl(siteInfo.whatsapp.href)?.startsWith(`https://wa.me/${WHATSAPP_NUMBER}`))
  assert.ok(sanitizeExternalUrl(siteInfo.whatsapp.directHref)?.startsWith(`https://wa.me/${WHATSAPP_NUMBER}`))
  assert.equal(siteInfo.phoneNote, 'Atención telefónica')
  for (const social of socialLinks) {
    assert.ok(sanitizeExternalUrl(social.href), `URL inválida en ${social.id}`)
  }
  assert.equal(socialLinks.some((social) => social.id === 'tiktok'), true)
  assert.equal(
    socialLinks.some((social) => social.id === 'youtube' && social.href === 'https://www.youtube.com/@iap.veracruz'),
    true,
  )
  assert.equal(officialChannels.some((channel) => channel.id === 'whatsapp'), true)
  for (const channel of officialChannels) {
    assert.ok(sanitizeExternalUrl(channel.href), `URL inválida en canal ${channel.id}`)
  }
})

test('WhatsApp Business genera enlaces seguros y opciones contextuales según la ruta activa', () => {
  assert.equal(buildWhatsAppUrl(), `https://wa.me/${WHATSAPP_NUMBER}`)
  assert.match(buildWhatsAppUrl('  Hola\u200B Maestría  '), /^https:\/\/wa\.me\/5212282370893\?text=Hola%20Maestr%C3%ADa$/)

  const routeCases = [
    { route: { name: 'program-detail', params: { slug: 'maestrias' } }, expectContextual: true, keyword: 'Maestría' },
    { route: { name: 'program-detail', params: { slug: 'doctorado' } }, expectContextual: true, keyword: 'Doctorado' },
    { route: { name: 'program-detail', params: { slug: 'diplomados' } }, expectContextual: true, keyword: 'Diplomados' },
    { route: { name: 'program-detail', params: { slug: 'microcredenciales' } }, expectContextual: true, keyword: 'Cursos' },
    { route: { name: 'professionalization' }, expectContextual: true, keyword: 'Maestría' },
    { route: { name: 'acervo' }, expectContextual: true, keyword: 'Transforma Veracruz' },
    { route: { name: 'about' }, expectContextual: true, keyword: 'institucional' },
    { route: { name: 'contact' }, expectContextual: true, keyword: 'atención' },
    { route: { name: 'home' }, expectContextual: false, keyword: 'Maestría' },
  ]

  for (const { route, expectContextual, keyword } of routeCases) {
    const context = getWhatsAppContext(route)
    const allOptions = [...context.contextualOptions, ...context.generalOptions]
    assert.ok(allOptions.length >= 3, `Faltan opciones en ${route.name}`)

    if (expectContextual) {
      assert.ok(context.contextualOptions.length >= 1, `Faltan opciones contextuales en ${route.name}`)
      assert.ok(
        context.contextualOptions.some((option) =>
          `${option.title} ${option.message}`.toLowerCase().includes(keyword.toLowerCase()),
        ),
        `Contexto inesperado en ${route.name}`,
      )
    } else {
      assert.equal(context.contextualOptions.length, 0)
    }

    assert.ok(context.calloutText?.trim().length > 0, `Falta calloutText en ${route.name}`)
    assert.ok(context.welcomeMessage?.trim().length > 0, `Falta welcomeMessage en ${route.name}`)
    assert.ok(context.inputPlaceholder?.trim().length > 0, `Falta inputPlaceholder en ${route.name}`)
    assert.ok(context.defaultComposerMessage?.trim().length > 0, `Falta defaultComposerMessage en ${route.name}`)

    for (const option of allOptions) {
      assert.ok(sanitizeExternalUrl(option.href)?.startsWith(`https://wa.me/${WHATSAPP_NUMBER}`))
    }
  }

  const maestriaContext = getWhatsAppContext({ name: 'program-detail', params: { slug: 'maestrias' } })
  assert.equal(
    resolveComposerWhatsAppUrl('Hola, quiero información de becas', maestriaContext),
    `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20quiero%20informaci%C3%B3n%20de%20becas`,
  )
  const fallbackComposerUrl = resolveComposerWhatsAppUrl('   ', maestriaContext)
  assert.ok(sanitizeExternalUrl(fallbackComposerUrl)?.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`))
  assert.ok(decodeURIComponent(fallbackComposerUrl).includes('Maestría en Administración Pública'))
})

test('El anuncio emergente y cintillo de Maestría respetan una única aparición por sesión y URL segura', () => {
  assert.equal(sanitizeExternalUrl(MAESTRIA_PROMO.enrollmentUrl), 'https://forms.gle/Luw9P7PEWsaR5z658')
  assert.equal(Array.isArray(MAESTRIA_PROMO.bannerTickerItems), true)
  assert.ok(MAESTRIA_PROMO.bannerTickerItems.length >= 2)

  const primaryNotice = admissionsNotices[0]
  assert.equal(primaryNotice?.type, 'banner')
  assert.equal(sanitizeExternalUrl(primaryNotice?.externalUrl), MAESTRIA_PROMO.enrollmentUrl)

  const createMockStorage = () => {
    const store = new Map()
    return {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
    }
  }

  const sessionA = createMockStorage()
  assert.equal(shouldShowPromoModal(sessionA), true)
  assert.equal(shouldShowPromoBanner(sessionA), false)

  markPromoModalSeen(sessionA)
  assert.equal(shouldShowPromoModal(sessionA), false)
  assert.equal(shouldShowPromoBanner(sessionA), true)

  markPromoBannerDismissed(sessionA)
  assert.equal(shouldShowPromoModal(sessionA), false)
  assert.equal(shouldShowPromoBanner(sessionA), false)

  const sessionB = createMockStorage()
  assert.equal(shouldShowPromoModal(sessionB), true)
  assert.equal(shouldShowPromoBanner(sessionB), false)

  const brokenStorage = {
    getItem: () => {
      throw new Error('Blocked')
    },
    setItem: () => {
      throw new Error('Blocked')
    },
  }
  assert.equal(shouldShowPromoModal(null), true)
  assert.equal(shouldShowPromoModal(brokenStorage), true)
  assert.equal(shouldShowPromoBanner(brokenStorage), false)
  assert.equal(markPromoModalSeen(brokenStorage), false)
  assert.equal(markPromoBannerDismissed(brokenStorage), false)
})

test('Acervo de información y revista Transforma Veracruz cumplen las reglas de la Fase 4', () => {
  assert.deepEqual(
    acervoSections.map((item) => item.hash),
    ['#capsulas', '#Transforma-Veracruz', '#biblioteca-virtual'],
  )
  assert.equal(revistaConvocatoria.name, 'Transforma Veracruz')
  assert.ok(sanitizeExternalUrl(buildWhatsAppUrl(revistaConvocatoria.whatsappMessage)))

  const revistaTexts = [
    revistaConvocatoria.badge,
    revistaConvocatoria.receptionLabel,
    revistaConvocatoria.receptionWindow,
    revistaConvocatoria.lead,
    revistaConvocatoria.pendingDetails,
  ]
  for (const text of revistaTexts) {
    assert.equal(/fecha l[ií]mite/i.test(text), false, `No debe usar "Fecha límite": ${text}`)
  }
})

test('El archivo public/.htaccess existe e incluye ruteo pre-renderizado, 404 real y cabeceras de seguridad', () => {
  const htaccessPath = resolve(publicDir, '.htaccess')
  assert.equal(existsSync(htaccessPath), true)

  const content = readFileSync(htaccessPath, 'utf8')
  assert.ok(content.includes('ErrorDocument 404 /404.html'))
  assert.ok(content.includes('RewriteCond %{THE_REQUEST}'))
  assert.ok(content.includes('RewriteRule ^index\\.html$ / [R=301,L]'))
  const rootIndex = content.indexOf('RewriteRule ^$ index.html [L]')
  const notFoundIndex = content.indexOf('RewriteRule ^ - [R=404,L]')
  assert.ok(rootIndex !== -1, 'Falta regla explícita para servir / con index.html')
  assert.ok(notFoundIndex !== -1, 'Falta regla catch-all 404')
  assert.ok(rootIndex < notFoundIndex, 'La regla de portada / debe preceder al catch-all 404')
  assert.ok(content.includes('_pages/$1.html'))
  assert.ok(content.includes('RewriteRule ^biblioteca/?$ /acervo [R=301,L]'))
  assert.ok(content.includes('(?!well-known/)'))
  assert.ok(content.includes("frame-ancestors 'none'"))
})
