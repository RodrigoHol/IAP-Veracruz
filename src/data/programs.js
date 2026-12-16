// RVOE compartido por Maestría y Doctorado (sustituir por el número oficial cuando el cliente lo proporcione)
const SHARED_RVOE = null

export const programs = [
  {
    slug: 'doctorado',
    category: 'Doctorado',
    title: 'Doctorado en Administración Pública',
    summary: 'Investigación avanzada para comprender y transformar las dinámicas gubernamentales.',
    image: 'images/salon-4.webp',
    bannerImage: 'images/banner-investigacion.webp',
    imageAlt: 'Docente impartiendo sesión académica del Doctorado en Administración Pública en el IAP Veracruz',
    imagePosition: '50% 20%',
    availability: 'upcoming',
    period: 'Agosto',
    modality: null,
    rvoe: SHARED_RVOE,
    showCurriculum: false,
    curriculumTitle: 'ESTRUCTURA CURRICULAR DEL PLAN DE ESTUDIOS DOCTORADO 2025',
    objective: null,
    duration: '4 ciclos académicos, de acuerdo con el plan de estudios 2025. Próximo periodo: agosto.',
    admissionProfile: null,
    graduateProfile:
      'Al concluir el Doctorado en Administración Pública, la persona egresada será capaz de generar investigación original y conocimiento de alto nivel sobre el Estado, el gobierno y la gestión pública en los ámbitos federal, estatal y municipal. Contará con el rigor teórico, jurídico y metodológico necesario para analizar políticas públicas, evaluar instituciones gubernamentales y formular propuestas innovadoras para la toma de decisiones estratégicas en el sector público, la academia y organismos especializados, contribuyendo con ética y responsabilidad social al fortalecimiento democrático y al desarrollo institucional.',
    cycleCount: 4,
    subjectCount: 12,
    cycles: [],
  },
  {
    slug: 'maestrias',
    category: 'Maestrías',
    title: 'Maestría en Administración Pública',
    summary: 'Herramientas estratégicas para innovar en la gestión estatal.',
    image: 'images/salon-5.webp',
    bannerImage: 'images/banner-profesionalizacion.webp',
    imageAlt: 'Estudiante de Maestría participando en clase en el IAP Veracruz',
    imagePosition: '50% 22%',
    availability: 'available',
    modality: 'Presencial',
    rvoe: SHARED_RVOE,
    showCurriculum: false,
    objective:
      'Formar profesionales altamente capacitados para participar en la innovación y el desarrollo teórico-práctico de las ciencias Administrativas, profundizando específicamente en los problemas y retos que enfrenten en la actualidad la Administración Pública del Gobierno Estatal.',
    duration: '18 materias y 5 cuatrimestres en dos años.',
    cycleUnit: 'cuatrimestres',
    admissionProfile: null,
    graduateProfile:
      'Al concluir la Maestría en Administración Pública, la persona egresada contará con una formación teórico-práctica sólida para analizar, diseñar y evaluar políticas públicas, presupuestos y procesos de gestión estatal y municipal con estricto apego al marco jurídico vigente. Será capaz de liderar estrategias de modernización administrativa, fiscalización y administración para resultados mediante nuevas tecnologías y herramientas de planeación, ejerciendo el servicio público con sentido de organización, independencia de juicio, vocación propositiva y un alto compromiso ético hacia la ciudadanía.',
    cycleCount: 5,
    subjectCount: 18,
    cycles: [],
  },
  {
    slug: 'diplomados',
    category: 'Diplomados',
    title: 'Diplomados',
    summary:
      'Fortalece tu perfil directivo y técnico mediante diplomados especializados de 100 a 120 horas con enfoque aplicado a la gestión pública y los procesos electorales, destacando el Diplomado en Estrategia Electoral y Campañas 2027.',
    image: 'images/salon-6.webp',
    bannerImage: 'images/banner-diplomados.webp',
    imageAlt: 'Participante en sesión académica de Diplomados en el IAP Veracruz',
    imagePosition: '50% 20%',
    availability: 'available',
    period: '2027',
    modality: null,
    objective: null,
    duration: 'Entre 100 y 120 horas.',
    admissionProfile: null,
    graduateProfile: null,
    catalogHeading: {
      kicker: 'Oferta de diplomados',
      title: 'Diplomados disponibles',
    },
    offerings: [
      {
        id: 'estrategia-electoral-campanas-2027',
        icon: 'campaign',
        area: 'Materia electoral',
        status: 'Oferta vigente · Inicio 2027',
        statusTone: 'available',
        title: 'Diplomado en Estrategia Electoral y Campañas 2027',
        duration: '100 horas',
        summary:
          'Programa de alta especialización diseñado para planear, dirigir y evaluar campañas electorales rumbo a 2027, integrando estrategia política, comunicación, estructura territorial, marco jurídico y análisis de datos.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el Diplomado en Estrategia Electoral y Campañas 2027 (100 horas) del IAP Veracruz.',
      },
    ],
    cycles: [],
  },
  {
    slug: 'microcredenciales',
    category: 'Microcredenciales y cursos',
    title: 'Microcredenciales y cursos',
    summary:
      'Cursos y microcredenciales de actualización en materia electoral y servicio público con herramientas de aplicación inmediata.',
    image: 'images/salon-2.webp',
    bannerImage: 'images/banner-institucional.webp',
    imageAlt: 'Aula equipada para microcredenciales y cursos de profesionalización en el IAP Veracruz',
    imagePosition: '50% 50%',
    availability: 'upcoming',
    hideDuration: true,
    modality: null,
    objective:
      'Descubre rutas focalizadas de actualización diseñadas para responder a los retos actuales del ámbito electoral y la gestión pública. Solicita información para conocer temarios, modalidades y próximas aperturas.',
    duration: null,
    admissionProfile: null,
    graduateProfile: null,
    catalogHeading: {
      kicker: 'Cursos en materia electoral',
      title: 'Temáticas especializadas',
    },
    offerings: [
      {
        id: 'comunicacion-politica-ia-campanas',
        icon: 'auto_awesome',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Comunicación política e IA para campañas',
        summary:
          'Domina narrativas estratégicas, posicionamiento digital y herramientas de inteligencia artificial aplicadas a campañas electorales contemporáneas.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Comunicación política e IA para campañas del IAP Veracruz.',
      },
      {
        id: 'derecho-electoral',
        icon: 'gavel',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Derecho electoral',
        summary:
          'Profundiza en las reglas de competencia, criterios jurisdiccionales, medios de impugnación y blindaje jurídico en cada etapa del proceso electoral.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Derecho electoral del IAP Veracruz.',
      },
      {
        id: 'fiscalizacion-gastos-campana',
        icon: 'account_balance',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Fiscalización y gastos de campaña',
        summary:
          'Aplica buenas prácticas de control financiero, comprobación de ingresos y egresos, topes de gastos y cumplimiento ante la autoridad electoral.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Fiscalización y gastos de campaña del IAP Veracruz.',
      },
      {
        id: 'operacion-estructura-electoral',
        icon: 'groups',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Operación electoral y estructura electoral',
        summary:
          'Diseña y coordina estructuras territoriales, movilización, capacitación de representantes y defensa del voto para la jornada electoral.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Operación electoral y estructura electoral del IAP Veracruz.',
      },
      {
        id: 'encuestas-opinion-publica-analisis-electoral',
        icon: 'bar_chart',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Encuestas, opinión pública y análisis electoral',
        summary:
          'Interpreta estudios demoscópicos, tendencias ciudadanas y escenarios competitivos para sustentar decisiones estratégicas basadas en evidencia.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Encuestas, opinión pública y análisis electoral del IAP Veracruz.',
      },
      {
        id: 'mapeo-geografia-electoral',
        icon: 'map',
        area: 'Materia electoral',
        status: 'Próximamente',
        statusTone: 'upcoming',
        title: 'Mapeo y geografía electoral',
        summary:
          'Convierte datos seccionales y cartografía electoral en diagnósticos territoriales precisos para priorizar esfuerzos y recursos en campo.',
        whatsappMessage:
          'Hola, me gustaría recibir informes sobre el curso Mapeo y geografía electoral del IAP Veracruz.',
      },
    ],
    cycles: [],
  },
]

export const getProgramBySlug = (slug) =>
  typeof slug === 'string' ? programs.find((program) => program.slug === slug) : undefined
