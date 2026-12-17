import { sanitizeText } from './security.js'

export const WHATSAPP_NUMBER = '5212282370893'
export const WHATSAPP_DISPLAY = '+52 1 228 237 0893'
const DEFAULT_FALLBACK_MESSAGE = 'Hola, me comunico desde el portal del IAP Veracruz para solicitar informes.'

/** Build a safe wa.me link with an optional sanitized prefilled message. */
export const buildWhatsAppUrl = (message = '') => {
  const cleaned = sanitizeText(message, 400)
  if (!cleaned) return `https://wa.me/${WHATSAPP_NUMBER}`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleaned)}`
}

const createOption = (id, title, description, message) => ({
  id,
  title,
  description,
  message,
  href: buildWhatsAppUrl(message),
})

const COMMON_OPTIONS = {
  maestria: createOption(
    'maestria-general',
    'Informes de Maestría',
    'Inscripción, fechas de inicio y requisitos',
    'Hola, me gustaría recibir informes sobre inscripción, fechas y requisitos de la Maestría en Administración Pública.',
  ),
  doctorado: createOption(
    'doctorado-general',
    'Informes de Doctorado',
    'Convocatoria, periodo de agosto y perfil',
    'Hola, me gustaría recibir informes sobre la convocatoria, requisitos y fechas del Doctorado en Administración Pública.',
  ),
  diplomados: createOption(
    'diplomados-general',
    'Informes de Diplomados',
    'Oferta disponible, modalidades y fechas',
    'Hola, me gustaría recibir informes sobre los Diplomados del IAP Veracruz, fechas de inicio e inscripciones.',
  ),
  cursos: createOption(
    'cursos-general',
    'Cursos y Microcredenciales',
    'Rutas cortas y capacitación para el servicio público',
    'Hola, me gustaría recibir informes sobre los cursos y microcredenciales disponibles en el IAP Veracruz.',
  ),
  general: createOption(
    'consulta-general',
    'Orientación general',
    'Atención directa con el equipo del IAP Veracruz',
    DEFAULT_FALLBACK_MESSAGE,
  ),
}

const PROGRAM_CONTEXTS = {
  maestrias: {
    sectionLabel: 'Maestría en Administración Pública',
    subtitle: 'Elige una consulta rápida sobre este posgrado',
    calloutText: '¿Dudas sobre la Maestría? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás consultando la Maestría en Administración Pública. Elige una opción o escríbenos tu duda para atenderte por WhatsApp.',
    inputPlaceholder: 'Escribe tu duda sobre la Maestría...',
    defaultComposerMessage:
      'Hola, me gustaría recibir informes sobre la Maestría en Administración Pública del IAP Veracruz.',
    contextualOptions: [
      createOption(
        'maestria-inscripcion',
        'Informes e inscripción a la Maestría',
        'Fechas, requisitos y proceso de admisión',
        'Hola, me gustaría recibir informes sobre inscripción, fechas y costos de la Maestría en Administración Pública.',
      ),
      createOption(
        'maestria-plan',
        'Solicitar plan de estudios de Maestría',
        'Tira de materias y estructura por cuatrimestres',
        'Hola, me interesa solicitar el plan de estudios y la tira de materias de la Maestría en Administración Pública.',
      ),
      createOption(
        'maestria-financiamiento',
        'Opciones de financiamiento y becas',
        'Alternativas de apoyo institucional disponibles',
        'Hola, quisiera conocer las opciones de financiamiento y becas disponibles para la Maestría en Administración Pública.',
      ),
    ],
    generalOptions: [COMMON_OPTIONS.doctorado, COMMON_OPTIONS.diplomados, COMMON_OPTIONS.general],
  },
  doctorado: {
    sectionLabel: 'Doctorado en Administración Pública',
    subtitle: 'Elige una consulta rápida sobre este posgrado',
    calloutText: '¿Informes del Doctorado? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás en la sección del Doctorado en Administración Pública. Selecciona una consulta o envíanos tu pregunta.',
    inputPlaceholder: 'Escribe tu duda sobre el Doctorado...',
    defaultComposerMessage:
      'Hola, me gustaría recibir informes sobre el Doctorado en Administración Pública del IAP Veracruz.',
    contextualOptions: [
      createOption(
        'doctorado-informes',
        'Informes sobre el Doctorado (Agosto)',
        'Convocatoria, requisitos y líneas de investigación',
        'Hola, me gustaría recibir informes sobre la convocatoria, requisitos y fechas del Doctorado en Administración Pública.',
      ),
      createOption(
        'doctorado-plan',
        'Solicitar plan de estudios de Doctorado',
        'Tira de materias y estructura de 4 ciclos',
        'Hola, me interesa solicitar el plan de estudios y la tira de materias del Doctorado en Administración Pública.',
      ),
      createOption(
        'doctorado-financiamiento',
        'Opciones de financiamiento y becas',
        'Alternativas de apoyo institucional disponibles',
        'Hola, quisiera conocer las opciones de financiamiento y apoyos disponibles para el Doctorado en Administración Pública.',
      ),
    ],
    generalOptions: [COMMON_OPTIONS.maestria, COMMON_OPTIONS.diplomados, COMMON_OPTIONS.general],
  },
  diplomados: {
    sectionLabel: 'Diplomados',
    subtitle: 'Consultas rápidas sobre Diplomados del IAP',
    calloutText: '¿Te interesa el Diplomado 2027? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás viendo nuestros Diplomados (100 a 120 horas), incluyendo el Diplomado en Estrategia Electoral y Campañas 2027. Elige una opción o pregúntanos directamente.',
    inputPlaceholder: 'Escribe tu duda sobre Diplomados...',
    defaultComposerMessage:
      'Hola, me gustaría recibir informes sobre el Diplomado en Estrategia Electoral y Campañas 2027 del IAP Veracruz.',
    contextualOptions: [
      createOption(
        'diplomado-electoral-2027',
        'Diplomado en Estrategia Electoral y Campañas 2027',
        '100 horas · Inicio 2027 · Informes e inscripción',
        'Hola, me gustaría recibir informes sobre el Diplomado en Estrategia Electoral y Campañas 2027 (100 horas) del IAP Veracruz.',
      ),
      COMMON_OPTIONS.diplomados,
    ],
    generalOptions: [COMMON_OPTIONS.maestria, COMMON_OPTIONS.doctorado, COMMON_OPTIONS.general],
  },
  microcredenciales: {
    sectionLabel: 'Microcredenciales y cursos',
    subtitle: 'Consultas rápidas sobre cursos en materia electoral',
    calloutText: '¿Buscas cursos en materia electoral? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás en Microcredenciales y cursos del IAP Veracruz. Elige una opción para recibir información sobre nuestros cursos en materia electoral.',
    inputPlaceholder: 'Escribe qué curso te interesa...',
    defaultComposerMessage:
      'Hola, me gustaría recibir informes sobre los cursos en materia electoral de Microcredenciales y cursos del IAP Veracruz.',
    contextualOptions: [
      createOption(
        'cursos-electorales',
        'Cursos en Materia Electoral',
        'Comunicación política, derecho, fiscalización, operación, encuestas y mapeo',
        'Hola, me gustaría recibir informes sobre los cursos en materia electoral del IAP Veracruz.',
      ),
      COMMON_OPTIONS.cursos,
      createOption(
        'cursos-institucionales',
        'Capacitación para dependencias o equipos',
        'Programas para personal del servicio público',
        'Hola, quisiera solicitar información sobre capacitación o cursos institucionales para personal del servicio público.',
      ),
    ],
    generalOptions: [COMMON_OPTIONS.maestria, COMMON_OPTIONS.diplomados, COMMON_OPTIONS.general],
  },
}

const ROUTE_CONTEXTS = {
  professionalization: {
    sectionLabel: 'Oferta Académica',
    subtitle: 'Selecciona el programa de tu interés',
    calloutText: '¿Orientación sobre programas? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás explorando la oferta académica del IAP Veracruz. Elige el programa de tu interés o escríbenos directamente.',
    inputPlaceholder: '¿Sobre qué programa deseas informes?',
    defaultComposerMessage:
      'Hola, me gustaría recibir orientación sobre la oferta académica y programas del IAP Veracruz.',
    contextualOptions: [
      COMMON_OPTIONS.maestria,
      COMMON_OPTIONS.doctorado,
      COMMON_OPTIONS.diplomados,
      COMMON_OPTIONS.cursos,
    ],
    generalOptions: [COMMON_OPTIONS.general],
  },
  acervo: {
    sectionLabel: 'Acervo de información',
    subtitle: 'Consultas sobre Transforma Veracruz, Cápsulas y Biblioteca',
    calloutText: '¿Dudas sobre la revista Transforma Veracruz? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás en el Acervo de información del IAP Veracruz. Podemos orientarte sobre la convocatoria de la revista Transforma Veracruz (recepción antes de la segunda semana de enero de 2027), Cápsulas y Biblioteca virtual.',
    inputPlaceholder: 'Escribe tu consulta sobre el Acervo o la revista...',
    defaultComposerMessage:
      'Hola, me gustaría recibir orientación sobre el Acervo de información y la revista Transforma Veracruz del IAP Veracruz.',
    contextualOptions: [
      createOption(
        'acervo-revista',
        'Revista Transforma Veracruz',
        'Orientación sobre participación antes de la segunda semana de enero de 2027',
        'Hola, me gustaría recibir orientación sobre la convocatoria de la revista Transforma Veracruz del IAP Veracruz.',
      ),
      createOption(
        'acervo-capsulas-biblioteca',
        'Cápsulas y Biblioteca virtual',
        'Información sobre próximos lanzamientos y recursos del acervo',
        'Hola, me gustaría recibir información sobre las próximas Cápsulas y la Biblioteca virtual del Acervo de información del IAP Veracruz.',
      ),
    ],
    generalOptions: [
      createOption(
        'oferta-academica',
        'Oferta académica (posgrados y diplomados)',
        'Información sobre programas vigentes',
        'Hola, me gustaría recibir información sobre la oferta académica y posgrados del IAP Veracruz.',
      ),
      COMMON_OPTIONS.general,
    ],
  },
  about: {
    sectionLabel: 'Conócenos — IAP Veracruz',
    subtitle: 'Vinculación e información institucional',
    calloutText: '¿Contacto institucional? Escríbenos',
    welcomeMessage:
      '¡Hola! Estás en Conócenos del IAP Veracruz. Podemos orientarte sobre vinculación, convenios o nuestros programas académicos.',
    inputPlaceholder: 'Escribe tu consulta institucional...',
    defaultComposerMessage:
      'Hola, me gustaría recibir información institucional o de vinculación con el IAP Veracruz.',
    contextualOptions: [
      createOption(
        'institucional-convenios',
        'Información institucional y convenios',
        'Vinculación, acuerdos y actividades del Instituto',
        'Hola, me gustaría recibir información institucional o sobre convenios y vinculación con el IAP Veracruz.',
      ),
    ],
    generalOptions: [COMMON_OPTIONS.maestria, COMMON_OPTIONS.doctorado, COMMON_OPTIONS.diplomados],
  },
  contact: {
    sectionLabel: 'Contacto y Atención',
    subtitle: 'Canales de atención directa del Instituto',
    calloutText: '¿Necesitas ayuda? Escríbenos aquí',
    welcomeMessage:
      '¡Hola! Estás en Contacto del IAP Veracruz. Elige una opción para abrir WhatsApp Business o escríbenos tu mensaje.',
    inputPlaceholder: 'Escribe tu mensaje para el IAP...',
    defaultComposerMessage:
      'Hola, me comunico desde la sección de Contacto del IAP Veracruz para solicitar orientación.',
    contextualOptions: [
      createOption(
        'contacto-horarios',
        'Horarios de atención y ubicación',
        'Visita presencial y orientación en Xalapa',
        'Hola, me gustaría consultar los horarios de atención y ubicación de las instalaciones del IAP Veracruz.',
      ),
      createOption(
        'contacto-atencion',
        'Atención general',
        'Orientación sobre trámites y servicios',
        'Hola, me comunico desde el portal del IAP Veracruz para solicitar orientación general.',
      ),
    ],
    generalOptions: [COMMON_OPTIONS.maestria, COMMON_OPTIONS.doctorado, COMMON_OPTIONS.diplomados],
  },
}

/** Return WhatsApp quick-message options and chat copy tailored to the active route. */
export const getWhatsAppContext = (route) => {
  const routeName = route?.name
  const slug = typeof route?.params?.slug === 'string' ? route.params.slug : ''

  if (routeName === 'program-detail' && PROGRAM_CONTEXTS[slug]) {
    return PROGRAM_CONTEXTS[slug]
  }

  if (typeof routeName === 'string' && ROUTE_CONTEXTS[routeName]) {
    return ROUTE_CONTEXTS[routeName]
  }

  return {
    sectionLabel: 'IAP Veracruz',
    subtitle: 'Elige una opción para iniciar tu conversación',
    calloutText: '¿Necesitas informes? Escríbenos',
    welcomeMessage:
      '¡Hola! Bienvenido al canal oficial de WhatsApp Business del IAP Veracruz. Elige una opción o escríbenos tu consulta.',
    inputPlaceholder: 'Escribe tu consulta...',
    defaultComposerMessage: DEFAULT_FALLBACK_MESSAGE,
    contextualOptions: [],
    generalOptions: [
      COMMON_OPTIONS.maestria,
      COMMON_OPTIONS.doctorado,
      COMMON_OPTIONS.diplomados,
      COMMON_OPTIONS.cursos,
      COMMON_OPTIONS.general,
    ],
  }
}

/** Resolve the target WhatsApp URL for the mini-chat composer input. */
export const resolveComposerWhatsAppUrl = (customText, context) => {
  const cleaned = sanitizeText(customText, 300)
  if (cleaned) return buildWhatsAppUrl(cleaned)
  return buildWhatsAppUrl(context?.defaultComposerMessage || DEFAULT_FALLBACK_MESSAGE)
}
