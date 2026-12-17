import { MAESTRIA_PROMO } from '../utils/promo.js'

export const heroSlides = [
  {
    image: 'images/fachada-1.webp',
    alt: 'Fachada principal del Instituto de Administración Pública de Veracruz',
    width: 1024,
    height: 682,
    position: '50% 35%',
    label: 'Fachada principal del IAP',
  },
  {
    image: 'images/area-comun-2.webp',
    alt: 'Jardín de acceso y placa institucional inaugural del IAP Veracruz',
    width: 1200,
    height: 900,
    position: '55% 55%',
    label: 'Acceso y placa institucional',
  },
]

export const admissionsNotices = [
  {
    id: 'admissions',
    type: 'banner',
    category: 'Admisiones',
    title: 'Maestría en Administración Pública — Inscríbete aquí',
    bannerImage: 'images/banner-maestria-inscripcion.webp',
    bannerWidth: 1600,
    bannerHeight: 450,
    bannerAlt:
      'Maestría en Administración Pública del IAP Veracruz — Inscríbete, clic aquí. Atención al 228 237 08 93 y en iapveracruz.edu.mx',
    externalUrl: MAESTRIA_PROMO.enrollmentUrl,
    linkAriaLabel: 'Inscribirse a la Maestría en Administración Pública en el formulario oficial',
  },
  {
    id: 'general',
    category: 'Avisos generales',
    kicker: 'Información institucional',
    title: 'Avisos del Instituto',
    description:
      'En este espacio encontrarás comunicados, fechas importantes y avisos generales del IAP Veracruz.',
    statusLabel: 'Información',
    statusValue: 'Se publicará aquí',
    linkLabel: 'Visitar redes oficiales',
    linkTo: '/contacto',
  },
  {
    id: 'news',
    category: 'Noticias',
    kicker: 'Actualizaciones',
    title: 'Novedades para la comunidad',
    description:
      'Aquí se compartirán noticias sobre programas, actividades y servicios del Instituto.',
    statusLabel: 'Novedades',
    statusValue: 'Próximamente',
    linkLabel: 'Explorar oferta académica',
    linkTo: '/profesionalizacion',
  },
]

export const facilities = [
  {
    image: 'images/fachada-2.webp',
    width: 1400,
    height: 788,
    wide: true,
    title: 'Acceso principal',
    caption: 'Sendero de ingreso y placa institucional',
    alt: 'Sendero de acceso principal y jardines del IAP Veracruz',
  },
  {
    image: 'images/fachada-3.webp',
    width: 1400,
    height: 788,
    wide: true,
    title: 'Sede y áreas exteriores',
    caption: 'Instalaciones y jardines del Instituto',
    alt: 'Vista exterior de la sede y áreas verdes del IAP Veracruz',
  },
  {
    image: 'images/salon-1.webp',
    width: 1200,
    height: 900,
    wide: false,
    title: 'Sala de seminarios',
    caption: 'Espacio para conferencias y sesiones académicas',
    alt: 'Sala de seminarios del IAP Veracruz',
  },
  {
    image: 'images/salon-2.webp',
    width: 1200,
    height: 900,
    wide: false,
    title: 'Aula equipada',
    caption: 'Salón con pizarrón y proyección',
    alt: 'Aula equipada con pizarrón y pantalla de proyección en el IAP Veracruz',
  },
  {
    image: 'images/salon-3.webp',
    width: 1200,
    height: 900,
    wide: false,
    title: 'Aulas de formación',
    caption: 'Mobiliario para grupos de posgrado y capacitación',
    alt: 'Aulas de formación para posgrados y capacitación en el IAP Veracruz',
  },
]

export const principles = [
  {
    number: '01',
    title: 'Misión',
    icon: 'flag',
    description:
      'Profesionalizar el servicio público mediante conocimiento, formación y compromiso con la sociedad.',
  },
  {
    number: '02',
    title: 'Visión',
    icon: 'visibility',
    description:
      'Ser un referente en la preparación de personas capaces de generar valor público en Veracruz.',
  },
  {
    number: '03',
    title: 'Valores',
    icon: 'verified_user',
    description:
      'Ética pública, transparencia, responsabilidad y vocación de servicio como guía cotidiana.',
  },
]

export const sectionBanners = {
  about: 'images/banner-conocenos.webp',
  professionalization: 'images/banner-profesionalizacion.webp',
  acervo: 'images/banner-investigacion.webp',
  contact: 'images/banner-contacto.webp',
}

export const acervoSections = [
  {
    id: 'capsulas',
    hash: '#capsulas',
    title: 'Cápsulas',
    navLabel: 'Cápsulas',
    navMeta: 'Próximamente',
    icon: 'play_circle',
    status: 'Próximamente',
    summary: 'Piezas breves de análisis y divulgación sobre administración pública y gestión gubernamental.',
  },
  {
    id: 'Transforma-Veracruz',
    hash: '#Transforma-Veracruz',
    title: 'Transforma Veracruz',
    navLabel: 'Transforma Veracruz',
    navMeta: 'Revista · Convocatoria abierta',
    icon: 'article',
    status: 'Convocatoria abierta',
    summary:
      'Revista institucional con convocatoria abierta para participar con artículos antes de la segunda semana de enero de 2027.',
  },
  {
    id: 'biblioteca-virtual',
    hash: '#biblioteca-virtual',
    title: 'Biblioteca virtual',
    navLabel: 'Biblioteca virtual',
    navMeta: 'Próximamente',
    icon: 'menu_book',
    status: 'Próximamente',
    summary: 'Catálogo digital de publicaciones, documentos y recursos de consulta.',
  },
]

export const revistaConvocatoria = {
  name: 'Transforma Veracruz',
  badge: 'Convocatoria abierta',
  receptionLabel: 'Recepción de artículos',
  receptionWindow: 'Antes de la segunda semana de enero de 2027',
  lead: 'Invitamos a personas investigadoras, docentes, especialistas y servidoras públicas a participar enviando sus artículos antes de la segunda semana de enero de 2027.',
  pendingDetails:
    'Las bases editoriales detalladas y el canal oficial de recepción se publicarán próximamente. Mientras tanto, puedes acercarte a nuestro equipo para recibir orientación previa.',
  whatsappMessage:
    'Hola, me gustaría recibir orientación sobre la convocatoria de la revista Transforma Veracruz del IAP Veracruz.',
}

export const homeAcervoMedia = {
  image: 'images/salon-2.webp',
  width: 1200,
  height: 900,
  alt: 'Aula equipada del Instituto de Administración Pública de Veracruz',
  note: 'Conocimiento para una mejor gestión pública',
}
