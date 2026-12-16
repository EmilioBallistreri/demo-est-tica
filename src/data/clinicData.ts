export type TreatmentCategory = 'facial' | 'corporal' | 'capilar' | 'aparatologia';

export interface Treatment {
  id: string;
  name: string;
  category: TreatmentCategory;
  categoryLabel: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  sessions: string;
  recovery: string;
  benefits: string[];
  idealFor: string;
  featured?: boolean;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  license: string;
  specialty: string;
  bio: string;
  credentials: string[];
  image: string;
}

export interface Branch {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  city: string;
  hoursWeek: string;
  hoursSat: string;
  phone: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  amenities: string[];
  image: string;
  mapUrl: string;
}

export interface Testimonial {
  id: string;
  patient: string;
  treatment: string;
  branch: string;
  quote: string;
  rating: number;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  author: string;
  image: string;
  content: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandName: 'ELÉA',
  subtitle: 'Medicina Estética & Bienestar',
  email: 'turnos@eleamedicinaestetica.com.ar',
  instagram: '@elea.medicinaestetica',
  whatsappGlobal: '5491140008200',
  whatsappGlobalDisplay: '+54 9 11 4000-8200',
  scheduleSummary: 'Lun a Vie 9:00 a 20:00 hs · Sáb 9:00 a 14:00 hs',
  foundedYear: 2016,
  stats: [
    { value: '+40', label: 'Protocolos Clínicos' },
    { value: '100%', label: 'Supervisión Médica' },
    { value: 'ANMAT', label: 'Tecnología Certificada' },
    { value: '+8.500', label: 'Pacientes Acompañados' },
  ],
};

export const CATEGORY_META: { id: 'todos' | TreatmentCategory; label: string; description: string }[] = [
  {
    id: 'todos',
    label: 'Todos',
    description: 'Catálogo completo de protocolos médicos y estéticos.',
  },
  {
    id: 'facial',
    label: 'Medicina Facial',
    description: 'Regeneración dérmica, bioestimulación y armonización con resultados naturales.',
  },
  {
    id: 'corporal',
    label: 'Estética Corporal',
    description: 'Modelado no invasivo, firmeza cutánea y bienestar integral del contorno corporal.',
  },
  {
    id: 'capilar',
    label: 'Salud Capilar',
    description: 'Diagnóstico tricológico médico y terapias de fortalecimiento folicular.',
  },
  {
    id: 'aparatologia',
    label: 'Aparatología & Spa',
    description: 'Equipamiento láser de última generación y protocolos de recuperación dérmica.',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'bioestimuladores-colageno',
    name: 'Bioestimuladores de Colágeno',
    category: 'facial',
    categoryLabel: 'Medicina Facial',
    tagline: 'Redensificación progresiva y firmeza natural',
    shortDescription:
      'Activación biológica del colágeno propio mediante ácido poli-L-láctico e hidroxiapatita de calcio para restaurar estructura sin alterar facciones.',
    fullDescription:
      'Protocolo médico regenerativo orientado a tratar la pérdida progresiva de firmeza y elasticidad en rostro, cuello y escote. Mediante la aplicación estratégica de bioestimuladores certificados (Sculptra®, Radiesse® o HarmonyCa®), se induce la síntesis natural de colágeno tipo I y III con resultados armónicos y duraderos.',
    duration: '45 minutos',
    sessions: '2 a 3 sesiones anuales',
    recovery: 'Retorno inmediato a la rutina',
    benefits: [
      'Mejora sustancial de la calidad, densidad y tensión de la piel',
      'Efecto tensor progresivo sin generar volúmenes artificiales',
      'Resultados clínicos sostenidos entre 18 y 24 meses',
    ],
    idealFor: 'Pacientes a partir de los 30 años con primeros signos de flacidez o pérdida de luminosidad.',
    featured: true,
    image: '/images/treatment-facial.jpg',
  },
  {
    id: 'bio-lifting-periocular',
    name: 'Bio Lifting Periocular',
    category: 'facial',
    categoryLabel: 'Medicina Facial',
    tagline: 'Mirada descansada con medicina regenerativa',
    shortDescription:
      'Protocolo combinado con polinucleótidos y complejos polirevitalizantes para revitalizar ojeras, párpados y líneas finas del contorno ocular.',
    fullDescription:
      'La piel periocular es hasta cinco veces más delgada que el resto del rostro y exige un abordaje específico. Nuestro protocolo combina biorrevitalización dérmica avanzada (NCTF 135 HA, aminoácidos y ácido hialurónico no reticulado) para mejorar la microcirculación, atenuar el aspecto cansado y redensificar sin sobrecargar la zona.',
    duration: '40 minutos',
    sessions: '3 sesiones (cada 21 días)',
    recovery: 'Leve enrojecimiento por 24 hs',
    benefits: [
      'Atenúa ojeras oscuras y finas arrugas dinámicas',
      'Hidratación profunda de párpado inferior y superior',
      'Preserva intacta la naturalidad de la expresión ocular',
    ],
    idealFor: 'Quienes buscan refrescar la mirada sin rellenos densos ni procedimientos quirúrgicos.',
    featured: true,
    image: '/images/treatment-facial.jpg',
  },
  {
    id: 'armonizacion-facial',
    name: 'Armonización Facial Conservadora',
    category: 'facial',
    categoryLabel: 'Medicina Facial',
    tagline: 'Equilibrio anatómico y respeto por tu identidad',
    shortDescription:
      'Evaluación tridimensional del rostro para reposicionar puntos de sostén con ácido hialurónico de alta integración tisular.',
    fullDescription:
      'Lejos de las transformaciones estandarizadas, nuestra armonización facial parte de un diagnóstico morfológico preciso. Utilizamos ácidos hialurónicos suizos de distintas reologías para acompañar la anatomía original, suavizar surcos y devolver soporte a tercios faciales con absoluta discreción.',
    duration: '50 minutos',
    sessions: '1 sesión + control a los 15 días',
    recovery: 'Mínima (24 a 48 hs)',
    benefits: [
      'Planificación médica personalizada según proporciones faciales',
      'Productos premium aprobados por FDA y ANMAT',
      'Resultados inmediatos que respetan la gestualidad natural',
    ],
    idealFor: 'Pacientes que desean restaurar contornos definidos y frescura sin evidencia de intervención.',
    image: '/images/hero-beauty.jpg',
  },
  {
    id: 'toxina-preventiva',
    name: 'Neuromodulación Facial Preventiva',
    category: 'facial',
    categoryLabel: 'Medicina Facial',
    tagline: 'Relajación precisa de líneas de expresión',
    shortDescription:
      'Microdosis personalizadas en tercio superior para suavizar entrecejo, frente y patas de gallo conservando la naturalidad expresiva.',
    fullDescription:
      'Mediante un mapeo muscular detallado en reposo y movimiento, aplicamos dosis calibradas que previenen la formación de arrugas estáticas profundas. El objetivo es un rostro sereno y luminoso, nunca rígido.',
    duration: '30 minutos',
    sessions: 'Cada 4 a 6 meses',
    recovery: 'Inmediata',
    benefits: [
      'Previene el marcado definitivo de líneas dinámicas',
      'Control médico incluido a los 14 días',
      'Aplicación confortable con técnica de microprecisión',
    ],
    idealFor: 'Prevención temprana o suavizado natural de líneas del tercio superior.',
    image: '/images/treatment-spa.jpg',
  },
  {
    id: 'remodelacion-corporal',
    name: 'Remodelación Corporal No Invasiva',
    category: 'corporal',
    categoryLabel: 'Estética Corporal',
    tagline: 'Contorno definido y firmeza sin cirugía',
    shortDescription:
      'Combinación sinérgica de radiofrecuencia multipolar, estimulación electromagnética y drenaje médico para redefinir zonas localizadas.',
    fullDescription:
      'Diseñamos planes corporales integrales adaptados a cada biotipo. Combinamos tecnologías de reducción de adiposidad localizada, tonificación muscular profunda y compactación dérmica para abordar abdomen, flancos, glúteos, brazos y cara interna de muslos.',
    duration: '60 minutos',
    sessions: '6 a 8 sesiones semanales',
    recovery: 'Sin reposo',
    benefits: [
      'Reduce adiposidad localizada resistente a dieta y ejercicio',
      'Mejora visible en textura, tonicidad y celulitis',
      'Seguimiento con antropometría y registro fotográfico clínico',
    ],
    idealFor: 'Hombres y mujeres que buscan perfeccionar el contorno corporal de forma progresiva y segura.',
    featured: true,
    image: '/images/treatment-body.jpg',
  },
  {
    id: 'bioestimulacion-corporal',
    name: 'Bioestimulación Corporal & Celulitis',
    category: 'corporal',
    categoryLabel: 'Estética Corporal',
    tagline: 'Calidad dérmica superior en piel corporal',
    shortDescription:
      'Protocolo médico inyectable orientado a tratar flacidez dérmica y pozos celulíticos en glúteos, abdomen, rodillas y brazos.',
    fullDescription:
      'Mediante la aplicación subcutánea de bioestimuladores de colágeno específicamente diluidos para tejido corporal, logramos reestructurar la matriz dérmica, suavizar irregularidades y recuperar tensión en zonas delicadas.',
    duration: '50 minutos',
    sessions: '2 a 3 sesiones (cada 45 días)',
    recovery: 'Actividad física suave a las 24 hs',
    benefits: [
      'Abordaje médico directo sobre la arquitectura del tejido',
      'Ideal como complemento post-embarazo o descenso de peso',
      'Mejora progresiva y sostenida durante más de un año',
    ],
    idealFor: 'Flacidez leve a moderada en abdomen, brazos, muslos o zona glútea.',
    image: '/images/treatment-body.jpg',
  },
  {
    id: 'mesoterapia-capilar',
    name: 'Medicina Regenerativa Capilar',
    category: 'capilar',
    categoryLabel: 'Salud Capilar',
    tagline: 'Fortalecimiento folicular con diagnóstico digital',
    shortDescription:
      'Abordaje médico de la caída capilar y afinamiento mediante tricoscopía digital, mesoterapia de precisión y factores de crecimiento.',
    fullDescription:
      'Cada plan comienza con una tricoscopía de alta definición para identificar el origen exacto del efluvio o alopecia. Combinamos microinyecciones de péptidos biomiméticos, vitaminas, dutasteride/minoxidil tópico-inyectable según indicación médica y terapia bioestimulante para frenar la caída y recuperar densidad.',
    duration: '40 minutos',
    sessions: '4 a 6 sesiones mensuales',
    recovery: 'Inmediata',
    benefits: [
      'Diagnóstico médico objetivo con seguimiento fotográfico tricoscópico',
      'Disminuye la caída y aumenta el grosor del tallo piloso',
      'Protocolo apto para alopecia femenina y masculina',
    ],
    idealFor: 'Pacientes con pérdida de densidad, caída estacional persistente o alopecia androgenética inicial.',
    featured: true,
    image: '/images/treatment-capilar.jpg',
  },
  {
    id: 'terapia-prp-capilar',
    name: 'Bioestimulación Folicular Autóloga',
    category: 'capilar',
    categoryLabel: 'Salud Capilar',
    tagline: 'Regeneración celular 100% biocompatible',
    shortDescription:
      'Concentrado de factores de crecimiento propios obtenidos en circuito cerrado estéril para revitalizar folículos debilitados.',
    fullDescription:
      'Procedimiento médico ambulatorio que aprovecha la capacidad regenerativa de las plaquetas del propio paciente para mejorar la vascularización del cuero cabelludo y prolongar la fase de crecimiento capilar.',
    duration: '45 minutos',
    sessions: '3 sesiones (cada 30 días)',
    recovery: 'Inmediata',
    benefits: [
      'Material biológico 100% autólogo, sin riesgo de rechazo',
      'Acelera la recuperación en pacientes post-implante capilar',
      'Mejora la vitalidad y el brillo natural del cabello',
    ],
    idealFor: 'Fortalecimiento preventivo y reactivación de folículos miniaturizados.',
    image: '/images/treatment-capilar.jpg',
  },
  {
    id: 'depilacion-laser-medica',
    name: 'Depilación Láser Médica Triláser',
    category: 'aparatologia',
    categoryLabel: 'Aparatología & Spa',
    tagline: 'Eficacia clínica en todo tipo de piel y época del año',
    shortDescription:
      'Plataforma láser de tres longitudes de onda simultáneas con cabezal refrigerado para una depilación confortable, rápida y segura.',
    fullDescription:
      'Equipos médicos calibrados periódicamente que combinan longitudes de onda Alexandrita, Diodo y Nd:YAG. Permite tratar fototipos claros y bronceados con máxima protección epidérmica y eficacia desde las primeras sesiones.',
    duration: '20 a 50 minutos según zona',
    sessions: '6 a 8 sesiones',
    recovery: 'Inmediata',
    benefits: [
      'Sistema de enfriamiento continuo para sesiones indoloras',
      'Mejora foliculitis e irritación por métodos tradicionales',
      'Evaluación previa de piel y lunares por nuestro equipo',
    ],
    idealFor: 'Quienes buscan una solución definitiva, segura y supervisada profesionalmente.',
    featured: true,
    image: '/images/treatment-spa.jpg',
  },
  {
    id: 'radiofrecuencia-microagujas',
    name: 'Radiofrecuencia Fraccionada con Microagujas',
    category: 'aparatologia',
    categoryLabel: 'Aparatología & Spa',
    tagline: 'Renovación profunda de textura, poros y cicatrices',
    shortDescription:
      'Tecnología mínimamente invasiva que combina microcanales controlados y energía térmica dérmica para remodelar el colágeno.',
    fullDescription:
      'Indicada para mejorar secuelas de acné, poros dilatados, estrías y pérdida de firmeza en rostro, cuello y abdomen. La emisión precisa en profundidad respeta la superficie cutánea, acortando al mínimo el tiempo de recuperación.',
    duration: '50 minutos',
    sessions: '3 sesiones (cada 30 a 45 días)',
    recovery: 'Eritema leve de 24 a 48 hs',
    benefits: [
      'Remodelación visible de poros, líneas finas y cicatrices',
      'Potenciable con exosomas o activos regenerativos tópicos',
      'Apta para distintos fototipos durante gran parte del año',
    ],
    idealFor: 'Pieles que requieren una mejora estructural profunda de textura y luminosidad.',
    image: '/images/treatment-facial.jpg',
  },
  {
    id: 'ritual-recuperacion-dermica',
    name: 'Spa Médico & Recuperación Dérmica',
    category: 'aparatologia',
    categoryLabel: 'Aparatología & Spa',
    tagline: 'Bienestar sensorial con respaldo dermatológico',
    shortDescription:
      'Higiene facial médica profunda, hidrodermoabrasión suave, terapia LED y máscaras calmantes formuladas según tu tipo de piel.',
    fullDescription:
      'Un espacio de pausa diseñado bajo rigor dermatológico. Restauramos la barrera cutánea, oxigenamos tejidos y preparamos la piel antes o después de procedimientos médicos o eventos importantes.',
    duration: '60 minutos',
    sessions: 'Mensual o estacional',
    recovery: 'Inmediata — efecto luminosidad instantánea',
    benefits: [
      'Activos dermocosméticos de grado médico sin fragancias irritantes',
      'Fototerapia LED regenerativa y descongestiva incluida',
      'Piel visiblemente más uniforme, hidratada y luminosa en una sesión',
    ],
    idealFor: 'Cuidado periódico de mantenimiento y preparación de la piel para ocasiones especiales.',
    image: '/images/treatment-spa.jpg',
  },
];

export const MEDICAL_TEAM: Doctor[] = [
  {
    id: 'dra-valeria-mendizabal',
    name: 'Dra. Valeria Mendizábal',
    role: 'Directora Médica · Dermatología & Medicina Estética',
    license: 'M.N. 142.890 · M.P. 228.410',
    specialty: 'Bioestimulación facial y dermatología regenerativa',
    bio: 'Médica egresada con diploma de honor (UBA), especialista en Dermatología y Posgrado en Medicina Estética y Regenerativa. Más de 12 años dedicados a protocolos conservadores orientados a la longevidad cutánea.',
    credentials: [
      'Miembro Titular Sociedad Argentina de Dermatología',
      'Fellowship en Medicina Regenerativa — Barcelona',
    ],
    image: '/images/doctor-1.jpg',
  },
  {
    id: 'dr-santiago-alcorta',
    name: 'Dr. Santiago Alcorta',
    role: 'Codirector · Medicina Regenerativa & Tricología',
    license: 'M.N. 138.512 · M.P. 219.044',
    specialty: 'Salud capilar, armonización y bioestimulación',
    bio: 'Médico cirujano especialista en Tricología Médica y Estética Facial. Lidera la unidad de diagnóstico capilar digital y los protocolos de armonización anatómica de mínima intervención.',
    credentials: [
      'Máster en Tricología e Injerto Capilar — Madrid',
      'Docente invitado en congresos de estética médica',
    ],
    image: '/images/doctor-2.jpg',
  },
  {
    id: 'dra-camila-etcheverry',
    name: 'Dra. Camila Etcheverry',
    role: 'Coordinadora de Aparatología & Estética Corporal',
    license: 'M.N. 156.204 · M.P. 241.785',
    specialty: 'Láser médico, remodelación corporal y calidad de piel',
    bio: 'Especialista en láser médico-estético y terapias combinadas no invasivas. Diseña programas integrales para remodelación corporal, recuperación postparto y renovación dérmica avanzada.',
    credentials: [
      'Certificación Internacional en Plataformas Láser Médicas',
      'Especialista en Medicina Estética Integral (AMA)',
    ],
    image: '/images/doctor-3.jpg',
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'palermo',
    name: 'Sede Palermo Botánico',
    neighborhood: 'Palermo · CABA',
    address: 'Av. Cerviño 3840, Piso 4',
    city: 'Ciudad Autónoma de Buenos Aires',
    hoursWeek: 'Lunes a Viernes de 9:00 a 20:00 hs',
    hoursSat: 'Sábados de 9:00 a 14:00 hs',
    phone: '(011) 4802-6410',
    whatsappDisplay: '+54 9 11 4000-8200',
    whatsappNumber: '5491140008200',
    amenities: [
      '6 consultorios médicos privados',
      'Sala de diagnóstico facial 3D y tricoscopía',
      'Estacionamiento de cortesía a 50 metros',
    ],
    image: '/images/clinic-interior.jpg',
    mapUrl: 'https://maps.google.com/?q=Palermo+Botanico+Buenos+Aires',
  },
  {
    id: 'nordelta',
    name: 'Sede Zona Norte',
    neighborhood: 'Vicente López · Libertador',
    address: 'Av. del Libertador 1420, Of. 208',
    city: 'Vicente López, Provincia de Buenos Aires',
    hoursWeek: 'Lunes a Viernes de 9:30 a 19:30 hs',
    hoursSat: 'Sábados de 9:30 a 13:30 hs',
    phone: '(011) 4795-3180',
    whatsappDisplay: '+54 9 11 4000-8215',
    whatsappNumber: '5491140008215',
    amenities: [
      'Suites exclusivas de aparatología y spa médico',
      'Ingreso privado y recepción personalizada',
      'Cochera cubierta dentro del complejo',
    ],
    image: '/images/clinic-branch-2.jpg',
    mapUrl: 'https://maps.google.com/?q=Vicente+Lopez+Avenida+del+Libertador',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patient: 'María Florencia G.',
    treatment: 'Bioestimuladores de Colágeno',
    branch: 'Sede Palermo Botánico',
    quote:
      'Buscaba un lugar serio donde me explicaran con criterio médico qué necesitaba mi piel, sin prometer cambios exagerados. El seguimiento de la Dra. Mendizábal y la calidez de todo el equipo superaron mis expectativas. Me ven descansada y luminosa, nadie nota qué me hice.',
    rating: 5,
  },
  {
    id: 't2',
    patient: 'Carolina M.',
    treatment: 'Bio Lifting Periocular',
    branch: 'Sede Zona Norte',
    quote:
      'Desde la primera consulta diagnóstica sentí tranquilidad absoluta. Las instalaciones son impecables, los tiempos se respetan con puntualidad y cada paso del tratamiento se explica con claridad. El cambio en mis ojeras fue súper natural.',
    rating: 5,
  },
  {
    id: 't3',
    patient: 'Martín R.',
    treatment: 'Medicina Regenerativa Capilar',
    branch: 'Sede Palermo Botánico',
    quote:
      'Llegué por recomendación para tratar la caída de cabello. El diagnóstico tricoscópico me permitió entender realmente qué estaba pasando y ver la evolución en fotos a los cuatro meses. Profesionalismo impecable.',
    rating: 5,
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'guia-bioestimuladores',
    title: 'Bioestimuladores de colágeno: qué son y cuál es el momento ideal para comenzar',
    category: 'Medicina Regenerativa',
    readTime: '4 min de lectura',
    date: 'Noviembre 2026',
    author: 'Dra. Valeria Mendizábal',
    image: '/images/treatment-facial.jpg',
    excerpt:
      'A partir de los 25 años nuestra producción natural de colágeno desciende progresivamente. Conocé cómo actúan los bioestimuladores para preservar la arquitectura de la piel.',
    content: [
      'A diferencia de los rellenos convencionales que buscan aportar volumen inmediato en una zona puntual, los bioestimuladores de colágeno trabajan a nivel celular reactivando a los fibroblastos para que produzcan nuevo colágeno propio de manera sostenida.',
      'El resultado es una mejora progresiva en la densidad, firmeza y luminosidad de la piel que comienza a percibirse a partir de las 4 a 6 semanas y se consolida durante los meses posteriores, manteniendo completamente intactos los rasgos personales.',
      'En consulta diagnóstica evaluamos el grosor dérmico, la edad biológica de la piel y los hábitos de cada paciente para definir tanto el activo indicado —ácido poli-L-láctico, hidroxiapatita de calcio o fórmulas híbridas— como la frecuencia anual más conveniente.',
    ],
  },
  {
    id: 'cuidado-piel-cambio-estacion',
    title: 'Cómo adaptar tu rutina dermocosmética ante el cambio de estación',
    category: 'Cuidado de la Piel',
    readTime: '3 min de lectura',
    date: 'Octubre 2026',
    author: 'Dra. Camila Etcheverry',
    image: '/images/treatment-spa.jpg',
    excerpt:
      'La radiación UV, el viento y la calefacción modifican el equilibrio de la barrera cutánea. Claves médicas para acompañar a tu piel durante todo el año.',
    content: [
      'Cada transición estacional altera el nivel de hidratación transepidérmica y la sensibilidad cutánea. Mientras los meses fríos permiten realizar procedimientos renovadores más profundos, las estaciones cálidas priorizan la fotoprotección inteligente y la biorrevitalización antioxidante.',
      'Una rutina efectiva no requiere decenas de productos, sino constancia y activos correctamente indicados: limpieza respetuosa, antioxidantes diurnos como vitamina C estabilizada, fotoprotección de amplio espectro reaplicada y un activo nocturno adaptado a la tolerancia individual.',
      'Acompañar el cuidado domiciliario con limpiezas médicas y sesiones periódicas de recuperación dérmica potencia notablemente la salud cutánea a largo plazo.',
    ],
  },
  {
    id: 'caida-capilar-diagnostico',
    title: 'Caída del cabello: por qué el diagnóstico tricoscópico es el primer paso',
    category: 'Salud Capilar',
    readTime: '4 min de lectura',
    date: 'Septiembre 2026',
    author: 'Dr. Santiago Alcorta',
    image: '/images/treatment-capilar.jpg',
    excerpt:
      'No todas las alopecias responden a la misma causa. Identificar el tipo de alteración folicular permite diseñar tratamientos realmente efectivos.',
    content: [
      'El estrés sostenido, los cambios hormonales, déficits nutricionales o la predisposición genética pueden manifestarse de forma similar frente al espejo, pero requieren estrategias terapéuticas completamente diferentes.',
      'La tricoscopía digital permite observar el cuero cabelludo y el diámetro de cada fibra capilar con gran aumento, sin dolor y en pocos minutos. De este modo, determinamos si estamos frente a un efluvio transitorio o ante signos tempranos de miniaturización folicular.',
      'Cuanto antes se inicia un plan médico estructurado, mayores son las posibilidades de frenar el proceso y recuperar densidad capilar de forma sostenida.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: '¿Cómo es la primera consulta de evaluación médica?',
    answer:
      'La primera consulta tiene una duración aproximada de 40 minutos. Uno de nuestros médicos realiza una historia clínica completa, evalúa la calidad de tu piel o cuero cabelludo con tecnología diagnóstica y diseña un plan escalonado acorde a tus objetivos, tiempos y presupuesto, sin compromiso de realizar el procedimiento ese mismo día.',
  },
  {
    question: '¿Todos los tratamientos son realizados por médicos matriculados?',
    answer:
      'Sí. Todos los procedimientos médicos, inyectables, diagnósticos faciales y capilares son efectuados exclusivamente por médicos matriculados especialistas. Las sesiones de aparatología y spa médico se ejecutan bajo protocolos estandarizados y supervisión médica permanente.',
  },
  {
    question: '¿Los resultados se ven naturales o cambian la expresión del rostro?',
    answer:
      'Nuestra filosofía clínica se basa en la medicina estética conservadora y regenerativa: priorizamos la salud y estructura del tejido para lograr un aspecto descansado, armónico y fiel a tus facciones, evitando excesos o rasgos artificiales.',
  },
  {
    question: '¿Puedo retomar mis actividades laborales luego de una sesión?',
    answer:
      'La gran mayoría de nuestros protocolos son ambulatorios y mínimamente invasivos, permitiendo volver a tu rutina habitual el mismo día. En los casos donde pueda existir un leve enrojecimiento temporal, siempre lo anticipamos en consulta para que puedas planificar tu agenda con tranquilidad.',
  },
  {
    question: '¿Qué medios de pago y facilidades ofrecen?',
    answer:
      'Aceptamos transferencia bancaria, tarjetas de débito y crédito en cuotas, y planes de seguimiento estructurados por etapas. Al finalizar la evaluación diagnóstica te entregamos el presupuesto detallado por escrito.',
  },
];
