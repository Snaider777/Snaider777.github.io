import type { Localized } from './types'

// Textos tomados de generar_cv.py (DATOS) y de Propuesta-perfil-LinkedIn.md, ya aprobados.

export const profile = {
  title: {
    en: 'Forward Deployed AI Engineer and Full Stack Developer',
    es: 'Forward Deployed AI Engineer y Desarrollador Full Stack',
  } satisfies Localized,
  tagline: {
    en: 'I build and maintain software products that companies use every day, and I use AI tools to deliver them faster without lowering the bar on quality.',
    es: 'Construyo y mantengo productos de software que las empresas usan todos los días, y uso herramientas de IA para entregarlos más rápido sin bajar la calidad.',
  } satisfies Localized,
  location: { en: 'Sonsonate, El Salvador', es: 'Sonsonate, El Salvador' } satisfies Localized,
  about: {
    en: [
      'At TicoNeural STUDIO I work as a Forward Deployed AI Engineer. I take what a client needs and turn it into a working product, from the database and the API to the screens people use. I work on a SaaS platform for schools, a healthcare management system and an insurance claims platform, built with TypeScript, React, Node.js and PostgreSQL.',
      'I also look after quality and releases. I review changes, keep the CI/CD pipelines healthy, run end to end tests and take new versions to production. After launch I keep each product running with constant maintenance.',
      'For almost four years I have also worked in customer service for a company in the United States. That work taught me to listen, to explain technical topics in plain words and to communicate in English with clients every day. I bring the same care to every product I build.',
      'I study Systems Engineering at Universidad de Sonsonate. I am open to remote roles in full stack development, AI engineering and software delivery.',
    ],
    es: [
      'En TicoNeural STUDIO trabajo como Forward Deployed AI Engineer. Tomo lo que necesita un cliente y lo convierto en un producto que funciona, desde la base de datos y la API hasta las pantallas que usan las personas. Trabajo en una plataforma SaaS para centros educativos, un sistema de gestión clínica y una plataforma de gestión de siniestros de seguros, hechos con TypeScript, React, Node.js y PostgreSQL.',
      'También me encargo de la calidad y de las salidas a producción. Reviso los cambios, mantengo sanos los procesos de CI/CD, ejecuto pruebas de punta a punta y publico las nuevas versiones. Después del lanzamiento mantengo cada producto funcionando con mantenimiento constante.',
      'Desde hace casi cuatro años también trabajo en atención al cliente para una empresa de Estados Unidos. Ese trabajo me enseñó a escuchar, a explicar temas técnicos con palabras sencillas y a comunicarme en inglés con clientes todos los días. Pongo el mismo cuidado en cada producto que construyo.',
      'Estudio Ingeniería en Sistemas en la Universidad de Sonsonate. Estoy abierto a puestos remotos en desarrollo full stack, ingeniería de IA y entrega de software.',
    ],
  } satisfies Localized<string[]>,
}

export interface Job {
  role: Localized
  place: Localized
  dates: Localized
  points: Localized<string[]>
}

export const experience: Job[] = [
  {
    role: { en: 'Forward Deployed AI Engineer', es: 'Forward Deployed AI Engineer' },
    place: { en: 'TicoNeural STUDIO, remote', es: 'TicoNeural STUDIO, remoto' },
    dates: { en: 'Nov 2026 to present', es: 'Nov 2026 a la fecha' },
    points: {
      en: [
        'Build client products with AI assisted engineering tools, directing coding agents and verifying their work with tests and code review.',
        'Develop full stack applications with TypeScript, React, NestJS, Express and PostgreSQL, with Redis queues and AWS S3 storage, for a SaaS education platform, a healthcare management system and an insurance claims platform.',
        'Supervise quality and releases with code review, CI/CD pipelines in GitHub Actions and end to end and accessibility tests with Playwright.',
        'Deploy production systems with Docker on Linux servers and keep them running with constant maintenance.',
        'Follow up on client projects and write technical documentation for every delivery.',
      ],
      es: [
        'Construyo productos para clientes con herramientas de ingeniería asistida por IA, dirigiendo agentes de programación y verificando su trabajo con pruebas y revisión de código.',
        'Desarrollo aplicaciones full stack con TypeScript, React, NestJS, Express y PostgreSQL, con colas en Redis y almacenamiento en AWS S3, para una plataforma SaaS educativa, un sistema de gestión clínica y una plataforma de gestión de siniestros de seguros.',
        'Superviso la calidad y las salidas a producción con revisión de código, procesos de CI/CD en GitHub Actions y pruebas de punta a punta y de accesibilidad con Playwright.',
        'Despliego sistemas en producción con Docker en servidores Linux y los mantengo funcionando con mantenimiento constante.',
        'Doy seguimiento a los proyectos de clientes y escribo documentación técnica para cada entrega.',
      ],
    },
  },
  {
    role: { en: 'Customer Service Representative', es: 'Customer Service Representative' },
    place: { en: 'Pronto Mowers, Boca Raton, Florida, remote', es: 'Pronto Mowers, Boca Raton, Florida, remoto' },
    dates: { en: 'Jan 2023 to present', es: 'Ene 2023 a la fecha' },
    points: {
      en: [
        'Support customers by phone, email, live chat and messaging with GoTo Connect and Zoho Desk.',
        'Manage orders and customer records in BigCommerce and handle payment questions with PayPal.',
        'Resolve claims and technical requests and reply to customer reviews in Stamped.',
      ],
      es: [
        'Atiendo clientes por teléfono, correo, chat en vivo y mensajería con GoTo Connect y Zoho Desk.',
        'Gestiono pedidos y registros de clientes en BigCommerce y consultas de pago con PayPal.',
        'Resuelvo reclamos y solicitudes técnicas y respondo reseñas de clientes en Stamped.',
      ],
    },
  },
  {
    role: { en: 'Independent projects', es: 'Proyectos independientes' },
    place: { en: 'Freelance', es: 'Freelance' },
    dates: { en: '2026', es: '2026' },
    points: {
      en: [
        'Developed with a small team the backend of a management system for a private medical center, in charge of security, deployment and maintenance with Node.js, Express, PostgreSQL, Docker and Nginx.',
        'Built a browser extension that speeds up the daily work of customer support agents in Zoho Desk.',
      ],
      es: [
        'Desarrollé con un equipo pequeño el backend de un sistema de gestión para un centro clínico privado, a cargo de la seguridad, el despliegue y el mantenimiento con Node.js, Express, PostgreSQL, Docker y Nginx.',
        'Desarrollé una extensión de navegador que agiliza el trabajo diario de los agentes de soporte en Zoho Desk.',
      ],
    },
  },
]

export interface Study {
  school: Localized
  detail: Localized
  dates: Localized
}

export const education: Study[] = [
  {
    school: { en: 'Universidad de Sonsonate', es: 'Universidad de Sonsonate' },
    detail: { en: 'Systems Engineering, in progress', es: 'Ingeniería en Sistemas, estudios en curso' },
    dates: { en: '2023 to present', es: '2023 a la fecha' },
  },
  {
    school: {
      en: 'Universidad de Sonsonate, Innovatech Elite program',
      es: 'Universidad de Sonsonate, programa Innovatech Elite',
    },
    detail: {
      en: 'Full stack web development certificate with JavaScript, Node.js, React, MySQL and GitHub. Collaborated on a balanced scorecard platform.',
      es: 'Certificado en desarrollo web full stack con JavaScript, Node.js, React, MySQL y GitHub. Colaboré en una plataforma de Cuadro de Mando Integral.',
    },
    dates: { en: '2024 to 2025', es: '2024 a 2025' },
  },
  {
    school: { en: 'Colegio Salarrué', es: 'Colegio Salarrué' },
    detail: {
      en: 'Technical high school diploma in Software Development',
      es: 'Bachillerato Técnico Vocacional en Desarrollo de Software',
    },
    dates: { en: '2020 to 2022', es: '2020 a 2022' },
  },
]

export const certifications: { name: Localized; issuer: string; year: string }[] = [
  { name: { en: 'AI Culture', es: 'Cultura IA' }, issuer: 'CPN', year: '2025' },
  { name: { en: 'Advanced Project Management', es: 'Gestión de Proyectos Avanzado' }, issuer: 'INCAF', year: '2024' },
  { name: { en: 'Basic Project Management', es: 'Gestión de Proyectos Básico' }, issuer: 'INCAF', year: '2024' },
]

export const skills: { group: Localized; items: string[] | Localized<string[]> }[] = [
  { group: { en: 'Languages', es: 'Lenguajes' }, items: ['TypeScript', 'JavaScript', 'Java', 'Kotlin', 'C++', 'SQL'] },
  { group: { en: 'Frontend', es: 'Frontend' }, items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Material UI'] },
  { group: { en: 'Backend', es: 'Backend' }, items: ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'REST APIs'] },
  { group: { en: 'Data', es: 'Datos' }, items: ['PostgreSQL', 'MySQL', 'Redis', 'Drizzle', 'Sequelize'] },
  { group: { en: 'DevOps', es: 'DevOps' }, items: ['Docker', 'GitHub Actions', 'Linux', 'Nginx', 'AWS S3'] },
  { group: { en: 'Quality', es: 'Calidad' }, items: { en: ['Playwright', 'Vitest', 'Code review', 'Accessibility testing'], es: ['Playwright', 'Vitest', 'Revisión de código', 'Pruebas de accesibilidad'] } },
  { group: { en: 'AI', es: 'IA' }, items: { en: ['AI assisted development', 'Coding agents', 'LLMs'], es: ['Desarrollo asistido por IA', 'Agentes de programación', 'LLM'] } },
]

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
  {
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'Professional working proficiency', es: 'Nivel profesional de trabajo' },
  },
]
