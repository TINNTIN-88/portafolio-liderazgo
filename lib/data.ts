export const studentData = {
  name: "Martin David Tax Gutierrez",
  university: "Universidad del Valle Altiplano",
  career: "Licenciatura en Informática",
  email: "davidtax57@gmail.com",
  phone: "+502 4071 7449",
  location: "Guatemala, Totonicapán",
  bio: "Soy un estudiante comprometido con el desarrollo de habilidades de liderazgo y trabajo en equipo. A través de diversas actividades y proyectos, he explorado diferentes estilos de liderazgo y técnicas de coaching que me han permitido crecer tanto personal como profesionalmente.",
  academicInterests: [
    "Desarrollo académico",
    "Desarrollo profesional",
    "Desarrollo en el ámbito laboral",
    "Liderazgo Transformacional",
    "Comunicación Efectiva",
  ],
  personalInterests: [
    "Deportes",
    "Lectura para el desarrollo personal",
    "Voluntariado",
    "Música",
    "Gastronomía",
    "Cultura",
    "Videojuegos",
  ],
  technicalSkills: [
    { name: "Liderazgo de equipos", level: 85 },
    { name: "Comunicación", level: 90 },
    { name: "Resolución de conflictos", level: 80 },
    { name: "Planificación estratégica", level: 75 },
    { name: "Trabajo colaborativo", level: 95 },
  ],
  softSkills: [
    "Empatía",
    "Escucha activa",
    "Motivación",
    "Pensamiento crítico",
    "Adaptabilidad",
    "Gestión emocional",
  ],
  timeline: [
    { 
      year: "2023", 
      title: "Finalización de Perito en Electrónica", 
      description: "Culminación de estudios técnicos en electrónica." 
    },
    { 
      year: "2024", 
      title: "Inicio de Técnico en Informática", 
      description: "Comienzo de la carrera universitaria. Primer acercamiento al liderazgo mediante el trabajo con grupos y compañeros." 
    },
    { 
      year: "2025", 
      title: "Finalización de carrera técnica", 
      description: "Culminación del técnico en informática. Interés creciente por el liderazgo y las diferentes formas de influir positivamente en jóvenes y equipos de trabajo." 
    },
    { 
      year: "2026", 
      title: "Inicio de Licenciatura en Informática", 
      description: "Comienzo de la licenciatura. Nuevos conocimientos adquiridos a través del curso de Liderazgo." 
    },
  ],
}

// Actividades destacadas para la página de inicio
export const featuredActivities = [
  {
    id: "autocoaching-proposito",
    title: "Autocoaching – Mi Propósito",
    description: "Actividad de reflexión personal para descubrir y definir mi propósito de vida y metas personales.",
    image: "/images/autocoaching.jpg",
  },
  {
    id: "tomando-riendas",
    title: "Tomando las Riendas",
    description: "Análisis del liderazgo de Jürgen Klinsmann y su impacto en la gestión del cambio.",
    image: "/images/kman.jpg",
  },
  {
    id: "tipos-lider",
    title: "Tipos de Líderes",
    description: "Estudio comparativo de los diferentes estilos de liderazgo: autocrático, democrático, liberal, transformacional y transaccional.",
    image: "/images/tipos-lideres.png",
  },
]

// Evidencias detalladas para la galería
export const evidenceGallery = [
  {
    id: "autocoaching-proposito",
    title: "Autocoaching – Mi Propósito",
    category: "Reflexión Personal",
    type: "documento",
    image: "/images/autocoaching.jpg",
    description: "La actividad \"Autocoaching – Mi Propósito\" consistió en un ejercicio de reflexión personal orientado a identificar metas, aspiraciones y compromisos relacionados con mi desarrollo personal y profesional. A través de preguntas guiadas, analicé qué deseo alcanzar en el futuro, qué aspectos debo mejorar y cuáles serán las acciones necesarias para convertirme en la persona que aspiro ser.",
    date: "2026-03-15",
    objectives: [
      "Reflexionar sobre mis metas personales y profesionales.",
      "Identificar fortalezas y oportunidades de mejora.",
      "Establecer compromisos concretos para mi crecimiento personal.",
      "Desarrollar una visión clara sobre mi propósito de vida.",
    ],
    learnings: "Esta actividad me permitió comprender la importancia de definir objetivos claros y mantener una visión a largo plazo. También aprendí que el crecimiento personal requiere disciplina, constancia y la capacidad de evaluar continuamente nuestras acciones para mantenernos alineados con nuestras metas.",
    leadershipConnection: "El liderazgo comienza con la capacidad de liderarse a uno mismo. A través de esta actividad fortalecí habilidades relacionadas con la responsabilidad, la autodisciplina, la planificación y la toma de decisiones conscientes.",
    personalConnection: "Me conecté profundamente con esta actividad porque me obligó a hacer preguntas difíciles sobre quién soy y qué quiero lograr.",
    reflection: "Uno de los mayores aprendizajes fue comprender que el éxito no depende únicamente de los resultados, sino también del compromiso diario con el desarrollo personal. Esta actividad me permitió visualizar la persona que deseo llegar a ser y reforzó mi convicción de trabajar constantemente para alcanzar mis objetivos académicos, profesionales y personales.",
  },
  {
    id: "tomando-riendas",
    title: "Tomando las Riendas",
    category: "Análisis de Caso",
    type: "presentacion",
    image: "/images/kman.jpg",
    description: "Esta actividad consistió en el análisis del liderazgo ejercido por Jürgen Klinsmann durante el proceso de transformación de la selección alemana de fútbol entre los años 2004 y 2006.",
    date: "2026-04-10",
    objectives: [
      "Analizar un caso real de liderazgo y gestión del cambio.",
      "Identificar las características de un líder transformacional.",
      "Comprender la importancia de la innovación y la visión estratégica.",
      "Reconocer el impacto que tiene el liderazgo sobre las personas y los equipos.",
    ],
    learnings: "El caso de Klinsmann me permitió comprender que los cambios importantes requieren visión, valentía y perseverancia.",
    leadershipConnection: "La experiencia de Klinsmann representa un claro ejemplo de liderazgo transformacional.",
    personalConnection: "Este caso me inspiró a ser más valiente en mi propio liderazgo.",
    reflection: "Este caso me hizo reflexionar sobre la importancia de asumir riesgos cuando se busca generar cambios positivos.",
  },
  {
    id: "tipos-lider",
    title: "Tipos de Líderes",
    category: "Investigación",
    type: "presentacion",
    image: "/images/tipos-lideres.jpg",
    description: "La actividad \"Tipos de Líderes\" consistió en investigar y analizar diferentes estilos de liderazgo: autocrático, democrático, liberal, transformacional y transaccional.",
    date: "2026-05-20",
    objectives: [
      "Identificar los principales estilos de liderazgo.",
      "Comparar las características de cada tipo de líder.",
      "Comprender cómo influyen los estilos de liderazgo en los equipos de trabajo.",
      "Reflexionar sobre el estilo de liderazgo que mejor se adapta a mi personalidad y valores.",
    ],
    learnings: "La actividad me permitió comprender que no existe un único estilo de liderazgo válido para todas las situaciones.",
    practicalApplication: "El conocimiento de los diferentes estilos de liderazgo facilita la toma de decisiones en entornos académicos, laborales y sociales.",
    personalConnection: "Al analizar los diferentes tipos, descubrí que mi estilo natural combina elementos democráticos y transformacionales.",
    reflection: "Esta actividad me ayudó a reconocer que un líder efectivo debe ser capaz de adaptar su estilo según las circunstancias.",
  },
]

// Competencias de liderazgo
export const competencies = [
  {
    id: 1,
    name: "Liderazgo Personal",
    description: "Capacidad para dirigir la propia vida con propósito, estableciendo metas claras y tomando decisiones alineadas con valores personales.",
    level: 85,
    category: "Liderazgo",
    relatedActivities: ["Autocoaching – Mi Propósito", "Tomando las Riendas"],
    evidences: [
      { id: 1, type: "proyecto", title: "Autocoaching – Mi Propósito", description: "Reflexión sobre propósito de vida" },
      { id: 2, type: "documento", title: "Plan de Desarrollo Personal", description: "Documento con metas y estrategias de crecimiento" },
    ],
  },
  {
    id: 2,
    name: "Comunicación Efectiva",
    description: "Habilidad para transmitir ideas de manera clara, escuchar activamente y adaptar el mensaje según la audiencia.",
    level: 90,
    category: "Comunicación",
    relatedActivities: ["Tipos de Líderes", "Autocoaching – Mi Propósito"],
    evidences: [
      { id: 3, type: "presentacion", title: "Tipos de Líderes", description: "Presentación oral sobre estilos de liderazgo" },
      { id: 4, type: "documento", title: "Autocoaching", description: "Comunicación de reflexiones personales" },
    ],
  },
  {
    id: 3,
    name: "Trabajo en Equipo",
    description: "Capacidad para colaborar efectivamente con otros, valorando las diferencias y contribuyendo al logro de objetivos comunes.",
    level: 88,
    category: "Colaboración",
    relatedActivities: ["Tomando las Riendas", "Tipos de Líderes"],
    evidences: [
      { id: 5, type: "proyecto", title: "Análisis de Klinsmann", description: "Trabajo colaborativo en análisis de caso" },
      { id: 6, type: "video", title: "Retroalimentación de Equipo", description: "Sesión de feedback grupal" },
    ],
  },
  {
    id: 4,
    name: "Toma de Decisiones",
    description: "Habilidad para analizar situaciones, evaluar alternativas y tomar decisiones oportunas considerando el impacto en el equipo.",
    level: 80,
    category: "Gestión",
    relatedActivities: ["Tomando las Riendas", "Autocoaching – Mi Propósito"],
    evidences: [
      { id: 7, type: "documento", title: "Caso Klinsmann", description: "Análisis de decisiones de liderazgo" },
      { id: 8, type: "presentacion", title: "Proceso de Decisión", description: "Metodología aplicada en reflexiones" },
    ],
  },
]

export const reflectionContent = {
  title: "Mi Crecimiento como Líder",
  introduction: "A lo largo de este semestre, he experimentado un crecimiento significativo en mis habilidades de liderazgo. Esta reflexión busca plasmar los momentos más significativos de mi crecimiento como líder en el desarrollo de competencias de liderazgo.",
  senecaQuote: "No es que tengamos poco tiempo, sino que perdemos mucho.",
  sections: [
    {
      title: "Mi Experiencia Durante el Curso",
      content: "Este curso ha sido una experiencia transformadora. Desde el primer día, me enfrenté a desafíos que me obligaron a salir de mi zona de confort. La metodología de aprendizaje basada en proyectos me permitió aplicar los conocimientos teóricos de manera práctica, lo cual fortaleció mi comprensión de los conceptos fundamentales del liderazgo.",
    },
    {
      title: "Logros Obtenidos",
      content: "Entre mis principales logros destaco: el desarrollo de mi estilo de liderazgo personal, la mejora significativa en mis habilidades de comunicación, y el reconocimiento por parte de mis compañeros como un colaborador confiable y empático.",
    },
    {
      title: "Habilidades Desarrolladas",
      content: "He desarrollado competencias sólidas en liderazgo personal, comunicación efectiva, trabajo en equipo y toma de decisiones. En el aspecto personal, he mejorado mi capacidad de escucha activa, empatía y gestión emocional.",
    },
    {
      title: "Aprendizajes Significativos",
      content: "El aprendizaje más valioso de este período ha sido comprender que el liderazgo es un proceso de crecimiento continuo, no un destino. Aprendí que la colaboración supera al individualismo y que el mejor líder es aquel que crea más líderes.",
    },
    {
      title: "Aplicación Futura del Conocimiento",
      content: "Planeo aplicar todo lo aprendido en mi vida personal y profesional. Las habilidades de liderazgo desarrolladas me servirán en cualquier contexto donde necesite trabajar con otros hacia objetivos comunes.",
    },
  ],
}

export const peerEvaluations = [
  {
    id: 1,
    name: "Tatiana",
    role: "Compañera de clase",
    date: "2026-05-15",
    rating: 5,
    comment: "Martin es un compañero en todo tiempo, siempre está para dar una mano, apoyar y liderar en todo momento. Es un líder nato, responsable y democrático.",
  },
]

export const mockComments = [
  {
    id: "1",
    name: "Tatiana",
    comment: "Martin es un compañero en todo tiempo, siempre está para dar una mano, apoyar y liderar en todo momento. Es un líder nato, responsable y democrático.",
    createdAt: new Date("2026-05-15T10:30:00"),
  },
]

export const stats = [
  { label: "Competencias Desarrolladas", value: 4 },
  { label: "Actividades Realizadas", value: 3 },
  { label: "Reflexiones Escritas", value: 5 },
]
