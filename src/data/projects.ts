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
        en: 'The team version showed the idea but left half of the menu empty. The admission pages had no content, several degrees shared the same text and the campus tour had no map. Someone who wanted to study there could not find out what a degree costs or when to enroll.',
        es: 'La versión del equipo mostraba la idea, pero dejaba vacía la mitad del menú. Las páginas de admisión no tenían contenido, varias carreras repetían el mismo texto y el recorrido no tenía mapa. Quien quería estudiar ahí no podía saber cuánto cuesta una carrera ni cuándo inscribirse.',
      },
      architecture: [
        { label: { en: '2025 catalog', es: 'Catálogo 2025' }, items: { en: ['Degrees', 'Fees', 'Calendar', 'Rules'], es: ['Carreras', 'Aranceles', 'Calendario', 'Reglamentos'] } },
        { label: { en: 'Tested logic', es: 'Lógica probada' }, items: { en: ['Costs', 'Grades', 'Dates', 'Search'], es: ['Costos', 'Notas', 'Fechas', 'Búsqueda'] } },
        { label: { en: 'Next.js static pages', es: 'Páginas estáticas de Next.js' }, items: { en: ['Degrees', 'Admission', 'Institution'], es: ['Carreras', 'Admisión', 'Institución'] } },
        { label: { en: 'Browser', es: 'Navegador' }, items: { en: ['Phone', 'Computer', 'Keyboard'], es: ['Teléfono', 'Computadora', 'Teclado'] } },
      ],
      features: {
        en: [
          'Degree search that understands words like lawyer or programming and suggests results while typing.',
          'Comparison of up to three degrees, with a link that keeps the filters.',
          'Term cost calculator for new students, current students and graduate programs.',
          'Academic calendar by month or as a list, filtered by enrollment, exams, payments or holidays.',
          'Calculator for the grade needed in the final exam, based on the university regulation.',
          'Campus map that zooms in on each building and lists what is inside.',
        ],
        es: [
          'Búsqueda de carreras que entiende palabras como abogado o programación y sugiere resultados mientras escribes.',
          'Comparación de hasta tres carreras, con un enlace que guarda los filtros.',
          'Calculadora del costo de un ciclo para nuevo ingreso, estudiantes activos y maestrías.',
          'Calendario académico por mes o en lista, filtrado por inscripción, exámenes, pagos o asuetos.',
          'Calculadora de la nota que se necesita en el examen final, según el reglamento de la universidad.',
          'Plano del campus que se acerca a cada edificio y muestra lo que hay adentro.',
        ],
      },
      outcome: {
        en: 'The site now covers every section the team had planned, with 17 degree pages and data taken from the official catalog. It remains an academic project and is not the official site of the university.',
        es: 'El sitio ya cubre todas las secciones que el equipo había planeado, con 17 páginas de carreras y datos tomados del catálogo oficial. Sigue siendo un proyecto académico y no es el sitio oficial de la universidad.',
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
        en: 'The team version could list objectives and edit percentages, but most of the menu had no pages behind it. The total was hard to trust because every objective counted the same, and nothing showed how one objective affects another.',
        es: 'La versión del equipo podía listar objetivos y editar porcentajes, pero casi todo el menú no tenía páginas detrás. El total era difícil de creer porque todos los objetivos contaban igual, y nada mostraba cómo un objetivo afecta a otro.',
      },
      architecture: [
        { label: { en: 'Views', es: 'Vistas' }, items: { en: ['Objectives', 'Strategy map', 'Tasks', 'Roles'], es: ['Objetivos', 'Mapa estratégico', 'Tareas', 'Roles'] } },
        { label: { en: 'Shared state', es: 'Estado compartido' }, items: { en: ['Reducer', 'Undo', 'Permissions'], es: ['Reducer', 'Deshacer', 'Permisos'] } },
        { label: { en: 'Tested rules', es: 'Reglas probadas' }, items: { en: ['Weighted progress', 'Plan', 'Status'], es: ['Avance por peso', 'Plan', 'Estado'] } },
        { label: { en: 'Browser storage', es: 'Datos en el navegador' }, items: { en: ['Demo data', 'Settings'], es: ['Datos de prueba', 'Ajustes'] } },
      ],
      features: {
        en: [
          'Objectives in a tree with sorting, search, filters and editing inside the cell.',
          'Strategy map that reads from causes to effects and highlights the chain of one objective.',
          'Progress compared with the plan, by perspective and month by month.',
          'Detail of each objective with sub objectives, tasks and activity in their own routes.',
          'Tasks, users, roles, notifications and a quick search with the keyboard.',
          'Light and dark themes, and a layout made for phones.',
        ],
        es: [
          'Objetivos en un árbol con orden, búsqueda, filtros y edición en la celda.',
          'Mapa estratégico que se lee de causas a efectos y resalta la cadena de un objetivo.',
          'Avance comparado con el plan, por perspectiva y mes a mes.',
          'Detalle de cada objetivo con sub objetivos, tareas y actividad en sus propias rutas.',
          'Tareas, usuarios, roles, notificaciones y una búsqueda rápida con el teclado.',
          'Temas claro y oscuro, y un diseño pensado para el teléfono.',
        ],
      },
      outcome: {
        en: 'Every option in the menu now opens a working page, and the total explains itself because the weight of each objective is visible. It runs in the browser with made up data, without a server.',
        es: 'Cada opción del menú ya abre una página que funciona, y el total se explica solo porque el peso de cada objetivo está a la vista. Corre en el navegador con datos inventados, sin servidor.',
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
    // Una entrada real deja de ser provisional aunque reemplace a un `placeholder`.
    bySlug.set(entry.slug, own ? { ...own, ...clean, placeholder: entry.placeholder ?? false } : entry)
  }
  return [...bySlug.values()]
}

const order = { work: 0, freelance: 1, personal: 2, academic: 3 } as const

export const projects: Project[] = merge()
  .filter((p) => SHOW_DRAFTS || p.status === 'ready')
  .sort((a, b) => {
    if (Boolean(a.placeholder) !== Boolean(b.placeholder)) return a.placeholder ? 1 : -1
    if (order[a.category] !== order[b.category]) return order[a.category] - order[b.category]
    return Number(b.year) - Number(a.year)
  })

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
