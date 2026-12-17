import { getProgramBySlug } from '../data/programs.js'
import { siteInfo, socialLinks } from '../data/site.js'

export const SITE_URL = siteInfo.siteUrl
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-iap-veracruz.jpg`
export const DEFAULT_OG_IMAGE_ALT =
  'Portal oficial del Instituto de Administración Pública del Estado de Veracruz, A.C. (IAP Veracruz)'

export const PUBLIC_ROUTES = [
  '/',
  '/conocenos',
  '/profesionalizacion',
  '/profesionalizacion/doctorado',
  '/profesionalizacion/maestrias',
  '/profesionalizacion/diplomados',
  '/profesionalizacion/microcredenciales',
  '/acervo',
  '/contacto',
]

const ROUTE_SEO = {
  home: {
    title: 'IAP Veracruz | Instituto de Administración Pública del Estado de Veracruz',
    description:
      'Portal oficial del Instituto de Administración Pública del Estado de Veracruz (IAP Veracruz). Maestría, Doctorado, Diplomados y cursos en Xalapa, Veracruz.',
    canonicalPath: '/',
    ogType: 'website',
  },
  about: {
    title: 'Conócenos | IAP Veracruz',
    description:
      'Conoce la historia, misión, visión, valores, Consejo Directivo e instalaciones del Instituto de Administración Pública del Estado de Veracruz, fundado en 1973 en Xalapa.',
    canonicalPath: '/conocenos',
    ogType: 'website',
    breadcrumbName: 'Conócenos',
  },
  professionalization: {
    title: 'Profesionalización y Posgrados | IAP Veracruz',
    description:
      'Oferta académica del IAP Veracruz: Maestría y Doctorado en Administración Pública, Diplomados y Microcredenciales para personas del servicio público en Veracruz.',
    canonicalPath: '/profesionalizacion',
    ogType: 'website',
    breadcrumbName: 'Profesionalización',
  },
  acervo: {
    title: 'Acervo de Información y Revista Transforma Veracruz | IAP Veracruz',
    description:
      'Acervo de información del IAP Veracruz: Cápsulas de divulgación, convocatoria abierta de la revista Transforma Veracruz y Biblioteca virtual.',
    canonicalPath: '/acervo',
    ogType: 'website',
    breadcrumbName: 'Acervo de información',
  },
  contact: {
    title: 'Contacto y Ubicación en Xalapa | IAP Veracruz',
    description:
      'Comunícate con el IAP Veracruz al 228 237 0893 o visítanos en Colmerillo No. 3, Nuevo Xalapa, 91097 Xalapa-Enríquez, Veracruz.',
    canonicalPath: '/contacto',
    ogType: 'website',
    breadcrumbName: 'Contacto',
  },
  'not-found': {
    title: 'Página no encontrada | IAP Veracruz',
    description:
      'La página que buscas no se encuentra disponible en el portal oficial del Instituto de Administración Pública del Estado de Veracruz.',
    canonicalPath: null,
    robots: 'noindex, follow',
    ogType: 'website',
  },
}

const PROGRAM_SEO = {
  maestrias: {
    title: 'Maestría en Administración Pública en Veracruz | IAP Veracruz',
    description:
      'Maestría en Administración Pública del IAP Veracruz en modalidad presencial en Xalapa: 18 materias en 5 cuatrimestres en dos años. Solicita el plan de estudios e informes.',
    credentialAwarded: 'Grado de Maestría en Administración Pública',
    timeToComplete: 'P2Y',
  },
  doctorado: {
    title: 'Doctorado en Administración Pública en Veracruz | IAP Veracruz',
    description:
      'Doctorado en Administración Pública del IAP Veracruz: 4 ciclos académicos y 12 asignaturas de investigación avanzada sobre Estado, gobierno y gestión pública. Solicita informes.',
    credentialAwarded: 'Grado de Doctorado en Administración Pública',
    timeToComplete: null,
  },
  diplomados: {
    title: 'Diplomados y Estrategia Electoral 2027 | IAP Veracruz',
    description:
      'Diplomados del IAP Veracruz de 100 a 120 horas, destacando el Diplomado en Estrategia Electoral y Campañas 2027 (100 horas). Solicita informes e inscripción.',
  },
  microcredenciales: {
    title: 'Microcredenciales y Cursos en Materia Electoral | IAP Veracruz',
    description:
      'Microcredenciales y cursos del IAP Veracruz en materia electoral: Comunicación política e IA, Derecho electoral, Fiscalización, Operación, Encuestas y Geografía electoral.',
  },
}

export const buildCanonicalUrl = (pathname) => {
  if (!pathname) return null
  if (pathname === '/') return `${SITE_URL}/`
  const normalized = pathname.startsWith('/') ? pathname.replace(/\/+$/, '') : `/${pathname.replace(/\/+$/, '')}`
  return `${SITE_URL}${normalized}`
}

export const buildOrganizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: siteInfo.name,
      alternateName: siteInfo.alternateNames,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/iap-logo.png`,
      },
      image: DEFAULT_OG_IMAGE,
      description:
        'Institución dedicada a la formación, investigación y profesionalización de las personas del sector público para fortalecer la gestión gubernamental en el Estado de Veracruz desde 1973.',
      foundingDate: String(siteInfo.foundedYear),
      telephone: siteInfo.phoneInternational,
      address: {
        '@type': 'PostalAddress',
        ...siteInfo.address,
      },
      areaServed: {
        '@type': 'State',
        name: 'Veracruz',
      },
      sameAs: socialLinks.map((social) => social.canonicalHref || social.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: siteInfo.brandName,
      alternateName: siteInfo.name,
      inLanguage: 'es-MX',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
})

const buildBreadcrumbJsonLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const buildProgramStructuredData = (program) => {
  if (!program) return null
  const programMeta = PROGRAM_SEO[program.slug] || {}
  const programUrl = buildCanonicalUrl(`/profesionalizacion/${program.slug}`)
  const graph = [
    buildBreadcrumbJsonLd([
      { name: 'Inicio', url: `${SITE_URL}/` },
      { name: 'Profesionalización', url: `${SITE_URL}/profesionalizacion` },
      { name: program.title, url: programUrl },
    ]),
  ]

  if (program.slug === 'maestrias' || program.slug === 'doctorado') {
    const programSchema = {
      '@type': ['EducationalOccupationalProgram', 'Course'],
      '@id': `${programUrl}#program`,
      name: program.title,
      description: program.objective || program.summary,
      url: programUrl,
      inLanguage: 'es-MX',
      occupationalCategory: 'Administración Pública',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
    }

    if (programMeta.credentialAwarded) {
      programSchema.educationalCredentialAwarded = programMeta.credentialAwarded
    }
    if (programMeta.timeToComplete) {
      programSchema.timeToComplete = programMeta.timeToComplete
    }
    if (program.modality) {
      programSchema.educationalProgramMode = program.modality
    }
    if (program.subjectCount) {
      programSchema.numberOfCredits = program.subjectCount
    }

    graph.unshift(programSchema)
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export const getRouteSeo = (route) => {
  const routeName = route?.name
  if (routeName === 'program-detail') {
    const slug = typeof route.params?.slug === 'string' ? route.params.slug : ''
    const program = getProgramBySlug(slug)
    if (program) {
      const custom = PROGRAM_SEO[program.slug] || {}
      return {
        title: custom.title || `${program.title} | IAP Veracruz`,
        description: custom.description || program.summary,
        canonicalUrl: buildCanonicalUrl(`/profesionalizacion/${program.slug}`),
        robots: 'index, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_IMAGE_ALT,
        structuredData: buildProgramStructuredData(program),
      }
    }
  }

  const preset = ROUTE_SEO[routeName] || ROUTE_SEO['not-found']
  const canonicalUrl = buildCanonicalUrl(preset.canonicalPath)
  let structuredData = null
  if (routeName === 'home') {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: preset.title,
          description: preset.description,
          inLanguage: 'es-MX',
          isPartOf: {
            '@id': `${SITE_URL}/#website`,
          },
          about: {
            '@id': `${SITE_URL}/#organization`,
          },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: DEFAULT_OG_IMAGE,
          },
        },
      ],
    }
  } else if (preset.breadcrumbName) {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbJsonLd([
          { name: 'Inicio', url: `${SITE_URL}/` },
          { name: preset.breadcrumbName, url: canonicalUrl },
        ]),
      ],
    }
  }

  return {
    title: preset.title,
    description: preset.description,
    canonicalUrl,
    robots: preset.robots || 'index, follow',
    ogType: preset.ogType || 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
    structuredData,
  }
}

const upsertMetaTag = (selector, attributes, content) => {
  if (typeof document === 'undefined') return
  let element = document.head.querySelector(selector)
  if (!content) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('meta')
    for (const [key, value] of Object.entries(attributes)) {
      element.setAttribute(key, value)
    }
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

const upsertCanonicalLink = (href) => {
  if (typeof document === 'undefined') return
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    link?.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

const upsertRouteJsonLd = (structuredData) => {
  if (typeof document === 'undefined') return
  const existing = document.getElementById('route-structured-data')
  if (!structuredData) {
    existing?.remove()
    return
  }
  const script = existing || document.createElement('script')
  script.id = 'route-structured-data'
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(structuredData)
  if (!existing) document.head.appendChild(script)
}

export const applyRouteSeo = (route) => {
  if (typeof document === 'undefined') return
  const seo = getRouteSeo(route)

  document.title = seo.title
  upsertMetaTag('meta[name="description"]', { name: 'description' }, seo.description)
  upsertMetaTag('meta[name="robots"]', { name: 'robots' }, seo.robots)
  upsertCanonicalLink(seo.canonicalUrl)

  upsertMetaTag('meta[property="og:type"]', { property: 'og:type' }, seo.ogType)
  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, seo.title)
  upsertMetaTag('meta[property="og:description"]', { property: 'og:description' }, seo.description)
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, seo.canonicalUrl)
  upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, seo.ogImage)
  upsertMetaTag('meta[property="og:image:alt"]', { property: 'og:image:alt' }, seo.ogImageAlt)

  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title)
  upsertMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description)
  upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, seo.ogImage)
  upsertMetaTag('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, seo.ogImageAlt)

  upsertRouteJsonLd(seo.structuredData)
}
