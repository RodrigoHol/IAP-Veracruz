export const PROMO_MODAL_STORAGE_KEY = 'iap_maestria_promo_modal_seen_v1'
export const PROMO_BANNER_STORAGE_KEY = 'iap_maestria_promo_banner_dismissed_v1'
export const PROMO_MODAL_DELAY_MS = 1500

export const MAESTRIA_PROMO = {
  kicker: 'Inscríbete ya',
  rvoe: 'RVOE ES018/2003',
  prefix: 'Maestría en',
  title: 'Administración Pública',
  startDateLabel: 'Inicio de clases',
  startDateValue: '9 de enero de 2027',
  summary:
    'Inscripciones abiertas en modalidad presencial en Xalapa. Forma parte de una institución con 53 años de excelencia académica en el servicio público.',
  ctaLabel: 'Inscríbete ya',
  bannerCtaLabel: 'Inscríbete',
  bannerText: 'Maestría en Administración Pública · Inicio de clases: 9 de enero',
  bannerTickerItems: [
    'Maestría en Administración Pública',
    'Inicio de clases: 9 de enero de 2027',
    'Inscripciones abiertas · Modalidad presencial en Xalapa',
    '53 años de excelencia académica',
  ],
  secondaryLabel: 'Ver información del programa',
  secondaryRoute: '/profesionalizacion/maestrias',
  enrollmentUrl: 'https://forms.gle/Luw9P7PEWsaR5z658',
  anniversaryNote: '53 años de excelencia académica · Modalidad presencial',
  flyerImage: 'images/promo-maestria-2027.webp',
  flyerWidth: 864,
  flyerHeight: 1152,
  flyerAlt:
    'Maestría en Administración Pública del IAP Veracruz — 8 de cada 10 líderes del sector público tienen un posgrado. Inicio de clases: 9 de enero de 2027.',
}

export const safeGetSessionFlag = (storage, key) => {
  try {
    return storage?.getItem(key) === '1'
  } catch {
    return false
  }
}

export const safeSetSessionFlag = (storage, key) => {
  try {
    storage?.setItem(key, '1')
    return true
  } catch {
    return false
  }
}

export const shouldShowPromoModal = (storage) =>
  !safeGetSessionFlag(storage, PROMO_MODAL_STORAGE_KEY)

export const markPromoModalSeen = (storage) =>
  safeSetSessionFlag(storage, PROMO_MODAL_STORAGE_KEY)

export const shouldShowPromoBanner = (storage) =>
  safeGetSessionFlag(storage, PROMO_MODAL_STORAGE_KEY) &&
  !safeGetSessionFlag(storage, PROMO_BANNER_STORAGE_KEY)

export const markPromoBannerDismissed = (storage) =>
  safeSetSessionFlag(storage, PROMO_BANNER_STORAGE_KEY)
