import type { PortfolioEntry, Project } from './types'
import imported from './imported.json'
// Alias de vite.config.ts. En producción apunta a una lista vacía, así los borradores nunca entran al bundle.
import importedDrafts from 'virtual:imported-drafts'

/**
 * Proyectos propios del portafolio. Las entradas de
 * ../portafolio-entradas se importan con `npm run import-entries`
 * a imported.json y, si comparten slug, reemplazan a las de este archivo.
 */
const local: PortfolioEntry[] = [
  {
    slug: 'uso-website',
    title: {
      en: 'Universidad de Sonsonate website proposal',
      es: 'Propuesta de sitio web para la Universidad de Sonsonate',
    },
    summary: {
      en: 'A redesign proposal for the university website with the academic programs catalog, faculty pages and a virtual campus tour.',
      es: 'Propuesta de rediseño del sitio de la universidad con el catálogo de carreras, las páginas de cada facultad y un recorrido virtual por el campus.',
    },
    category: 'academic',
    code: 'public',
    team: { en: 'Team of four students', es: 'Equipo de cuatro estudiantes' },
    role: {
      en: 'Front end developer in a team of four. I set up the Next.js project, built most of the home page and the campus tour, and merged the team branches.',
      es: 'Desarrollador front end en un equipo de cuatro. Creé el proyecto en Next.js, construí la mayor parte de la página de inicio y el recorrido por el campus, y uní las ramas del equipo.',
    },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Keen Slider'],
    highlights: {
      en: [
        'Created the front end skeleton and the folder structure the team worked on.',
        'Built the academic programs slider with filters by faculty and an animated grid.',
        'Built the welcome, agreements and news sections with scroll animations.',
        'Built the campus tour pages for labs, campus spaces and the campus map.',
        'Refactored the navigation bar scroll behavior and integrated the team branches.',
      ],
      es: [
        'Creé el esqueleto del front end y la estructura de carpetas con la que trabajó el equipo.',
        'Construí el carrusel de oferta académica con filtros por facultad y una cuadrícula animada.',
        'Construí las secciones de bienvenida, convenios y noticias con animaciones al hacer scroll.',
        'Construí las páginas del recorrido por el campus con laboratorios, espacios y mapa.',
        'Reorganicé el comportamiento de la barra de navegación al hacer scroll y uní las ramas del equipo.',
      ],
    },
    links: { repo: 'https://github.com/Snaider777/universidadsonsonate' },
    images: [],
    status: 'ready',
    year: 2025,
    case: {
      problem: {
        en: 'The class challenge was to propose a modern, responsive website for the university that makes it easy to explore its programs, faculties and campus.',
        es: 'El reto de la clase era proponer un sitio moderno y adaptable para la universidad que facilitara conocer sus carreras, sus facultades y su campus.',
      },
      architecture: [
        { label: { en: 'Browser', es: 'Navegador' }, items: { en: ['Desktop', 'Mobile'], es: ['Computadora', 'Teléfono'] } },
        { label: { en: 'Next.js App Router', es: 'Next.js App Router' }, items: { en: ['Home', 'Academic programs', 'Institution', 'Campus tour'], es: ['Inicio', 'Oferta académica', 'Institución', 'Recorrido'] } },
        { label: { en: 'React components', es: 'Componentes React' }, items: { en: ['Sliders', 'Sections', 'Navigation'], es: ['Carruseles', 'Secciones', 'Navegación'] } },
        { label: { en: 'Static assets', es: 'Recursos estáticos' }, items: { en: ['Images', 'Videos'], es: ['Imágenes', 'Videos'] } },
      ],
      features: {
        en: [
          'Home page with a video intro, academic programs, agreements and news.',
          'Academic programs catalog filtered by faculty.',
          'Faculty pages with their own routes.',
          'Virtual campus tour with labs, spaces and a map.',
          'Responsive layout for phones and desktops.',
        ],
        es: [
          'Página de inicio con video de entrada, oferta académica, convenios y noticias.',
          'Catálogo de carreras filtrado por facultad.',
          'Páginas de cada facultad con sus propias rutas.',
          'Recorrido virtual por el campus con laboratorios, espacios y mapa.',
          'Diseño adaptable para teléfonos y computadoras.',
        ],
      },
      outcome: {
        en: 'The team delivered a working proposal for the class. It gave me practice with Next.js routing, reusable components and working with Git branches in a team.',
        es: 'El equipo entregó una propuesta funcional para la clase. Me dio práctica con las rutas de Next.js, los componentes reutilizables y el trabajo con ramas de Git en equipo.',
      },
    },
  },
  {
    slug: 'cmi-dashboard',
    title: {
      en: 'CMI balanced scorecard platform',
      es: 'Plataforma de Cuadro de Mando Integral (CMI)',
    },
    summary: {
      en: 'A web platform to track institutional goals and their progress, built during the Innovatech Elite program at Universidad de Sonsonate.',
      es: 'Plataforma web para dar seguimiento a los objetivos institucionales y su avance, hecha durante el programa Innovatech Elite de la Universidad de Sonsonate.',
    },
    category: 'academic',
    code: 'public',
    team: { en: 'Team of six students', es: 'Equipo de seis estudiantes' },
    role: {
      en: 'Front end developer in a team of six. I started the project and built the sign in flow, the protected routes and parts of the progress tree grid.',
      es: 'Desarrollador front end en un equipo de seis. Inicié el proyecto y construí el flujo de inicio de sesión, las rutas protegidas y partes de la tabla de avance.',
    },
    stack: ['React', 'Vite', 'React Router', 'TanStack Table', 'CSS', 'REST API'],
    highlights: {
      en: [
        'Created the React and Vite project the team built on.',
        'Built the login page with sign in, sign out and error handling.',
        'Added protected routes with a loading state while the session is checked.',
        'Organized the app routes and the header with the signed in user.',
        'Worked on the tree grid so progress percentages can be edited.',
      ],
      es: [
        'Creé el proyecto en React y Vite sobre el que trabajó el equipo.',
        'Construí la página de inicio de sesión con entrada, salida y manejo de errores.',
        'Agregué rutas protegidas con un estado de carga mientras se verifica la sesión.',
        'Ordené las rutas de la aplicación y el encabezado con el usuario conectado.',
        'Trabajé en la tabla jerárquica para poder editar los porcentajes de avance.',
      ],
    },
    links: { repo: 'https://github.com/Snaider777/CMI-main' },
    images: [],
    status: 'ready',
    year: 2025,
    case: {
      problem: {
        en: 'The program asked for a single place where the university could see its strategic goals, the indicators under each goal and how far along each one is.',
        es: 'El programa pedía un solo lugar donde la universidad pudiera ver sus objetivos estratégicos, los indicadores de cada objetivo y cuánto ha avanzado cada uno.',
      },
      architecture: [
        { label: { en: 'Browser', es: 'Navegador' }, items: ['React SPA'] },
        { label: { en: 'Routing', es: 'Rutas' }, items: { en: ['React Router', 'Protected routes'], es: ['React Router', 'Rutas protegidas'] } },
        { label: { en: 'Views', es: 'Vistas' }, items: { en: ['Login', 'Sidebar', 'Tree grid', 'Charts'], es: ['Inicio de sesión', 'Menú lateral', 'Tabla jerárquica', 'Gráficas'] } },
        { label: { en: 'Backend', es: 'Backend' }, items: { en: ['REST API', 'User session'], es: ['API REST', 'Sesión de usuario'] } },
      ],
      features: {
        en: [
          'Sign in and sign out with protected pages.',
          'Sidebar navigation with the signed in user.',
          'Tree grid of goals and indicators with editable progress.',
          'Cards and charts that summarize progress.',
        ],
        es: [
          'Inicio y cierre de sesión con páginas protegidas.',
          'Navegación lateral con el usuario conectado.',
          'Tabla jerárquica de objetivos e indicadores con avance editable.',
          'Tarjetas y gráficas que resumen el avance.',
        ],
      },
      outcome: {
        en: 'The team built a working prototype during the program. It was my first project coordinating a shared codebase with several branches and reviewers.',
        es: 'El equipo construyó un prototipo funcional durante el programa. Fue mi primer proyecto coordinando una base de código compartida con varias ramas y revisores.',
      },
    },
  },
  {
    slug: 'muebleria-javafx',
    title: {
      en: 'Furniture sales management desktop app',
      es: 'Aplicación de escritorio para ventas de muebles',
    },
    summary: {
      en: 'A JavaFX desktop client to manage the sales, products, clients, employees, users and reports of a furniture store through a REST API.',
      es: 'Cliente de escritorio en JavaFX para gestionar ventas, productos, clientes, empleados, usuarios y reportes de una mueblería a través de una API REST.',
    },
    category: 'academic',
    code: 'public',
    team: { en: 'Team of five students', es: 'Equipo de cinco estudiantes' },
    role: {
      en: 'Developer in a team of five. I created the project and the CRUD templates, built the logic that shows each view according to roles and permissions, and merged the team branches.',
      es: 'Desarrollador en un equipo de cinco. Creé el proyecto y las plantillas de CRUD, construí la lógica que muestra cada vista según roles y permisos, y uní las ramas del equipo.',
    },
    stack: ['Java', 'JavaFX', 'FXML', 'Jackson', 'ControlsFX', 'JasperReports', 'REST API'],
    highlights: {
      en: [
        'Created the Maven project and the JavaFX templates for every CRUD screen.',
        'Built the logic that shows or hides views according to the user roles and permissions.',
        'Worked on the roles and permissions screen to review the permissions of each role.',
        'Integrated the branches of the team before each delivery.',
      ],
      es: [
        'Creé el proyecto Maven y las plantillas de JavaFX para cada pantalla de CRUD.',
        'Construí la lógica que muestra u oculta las vistas según los roles y permisos del usuario.',
        'Trabajé en la pantalla de roles y permisos para revisar los permisos de cada rol.',
        'Integré las ramas del equipo antes de cada entrega.',
      ],
    },
    links: { repo: 'https://github.com/Snaider777/Proyecto-final-desarrollo-2' },
    images: [],
    status: 'ready',
    year: 2025,
    case: {
      problem: {
        en: 'The final project of the course asked for one desktop tool that a furniture store could use for its daily work, from registering sales to managing staff access and printing reports.',
        es: 'El proyecto final del curso pedía una sola herramienta de escritorio que una mueblería pudiera usar en su trabajo diario, desde registrar ventas hasta controlar el acceso del personal e imprimir reportes.',
      },
      architecture: [
        { label: { en: 'Desktop UI', es: 'Interfaz de escritorio' }, items: { en: ['FXML views', 'Controllers', 'CSS'], es: ['Vistas FXML', 'Controladores', 'CSS'] } },
        { label: { en: 'Services', es: 'Servicios' }, items: { en: ['Auth', 'Sales', 'Products', 'Roles'], es: ['Autenticación', 'Ventas', 'Productos', 'Roles'] } },
        { label: { en: 'HTTP client', es: 'Cliente HTTP' }, items: ['Java HttpClient', 'Jackson'] },
        { label: { en: 'Backend', es: 'Backend' }, items: { en: ['REST API', 'SQL Server'], es: ['API REST', 'SQL Server'] } },
      ],
      features: {
        en: [
          'Sign in with views that change by role and permission.',
          'Sales, products, clients and employees with full CRUD.',
          'Roles and permissions management.',
          'Dashboard with summary cards.',
          'Printable reports with JasperReports.',
        ],
        es: [
          'Inicio de sesión con vistas que cambian según el rol y los permisos.',
          'Ventas, productos, clientes y empleados con CRUD completo.',
          'Gestión de roles y permisos.',
          'Panel con tarjetas de resumen.',
          'Reportes imprimibles con JasperReports.',
        ],
      },
      outcome: {
        en: 'The team delivered the app as the final project of the course. My part taught me to design access control on the client side and to keep a shared Git history clean.',
        es: 'El equipo entregó la aplicación como proyecto final del curso. Mi parte me enseñó a diseñar el control de acceso del lado del cliente y a mantener limpio un historial de Git compartido.',
      },
    },
  },
]

/** Lugares provisionales. Son borradores, así que no salen en producción. */
function placeholder(
  slug: string,
  title: { en: string; es: string },
  category: PortfolioEntry['category'],
): PortfolioEntry {
  return {
    slug,
    title,
    summary: {
      en: 'Case study in preparation. This space is reserved while the details are reviewed.',
      es: 'Caso de estudio en preparación. Este espacio queda reservado mientras se revisan los detalles.',
    },
    category,
    code: 'private',
    role: { en: 'To be confirmed', es: 'Por confirmar' },
    stack: [],
    highlights: { en: [], es: [] },
    links: {},
    images: [],
    status: 'draft-needs-approval',
    year: 2026,
    placeholder: true,
  }
}

// Los casos de TicoNeural y el sistema clínico ya llegan desde portafolio-entradas
// (casos de estudio importados).
const placeholders: PortfolioEntry[] = [
  placeholder('ev', { en: 'EV project', es: 'Proyecto EV' }, 'personal'),
  placeholder('memorama', { en: 'Memorama memory game', es: 'Memorama' }, 'personal'),
]

export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === 'true'

function merge(): Project[] {
  const bySlug = new Map<string, Project>()
  for (const entry of [...local, ...placeholders]) bySlug.set(entry.slug, { ...entry, media: [] })
  // La carpeta de entradas gana sobre las entradas locales con el mismo slug. Los campos que la entrada
  // importada no trae (por ejemplo `case`, con el diagrama de arquitectura) se conservan de la local.
  for (const entry of [...imported, ...importedDrafts] as unknown as Project[]) {
    const own = bySlug.get(entry.slug)
    const clean = Object.fromEntries(Object.entries(entry).filter(([, v]) => v !== undefined && v !== null)) as Project
    bySlug.set(entry.slug, own ? { ...own, ...clean } : entry)
  }
  return [...bySlug.values()]
}

const order = { work: 0, freelance: 1, personal: 2, academic: 3 } as const

export const projects: Project[] = merge()
  .filter((p) => SHOW_DRAFTS || p.status === 'ready')
  .sort((a, b) => {
    if (a.placeholder !== b.placeholder) return a.placeholder ? 1 : -1
    if (order[a.category] !== order[b.category]) return order[a.category] - order[b.category]
    return Number(b.year) - Number(a.year)
  })

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
