export type Lang = 'en' | 'es'
export type Localized<T = string> = Record<Lang, T>

export type Category = 'work' | 'freelance' | 'personal' | 'academic'
export const CATEGORIES: Category[] = ['work', 'freelance', 'personal', 'academic']

export interface ArchitectureLayer {
  label: Localized
  /** Nombres técnicos iguales en ambos idiomas, o una lista por idioma. */
  items: string[] | Localized<string[]>
}

export interface CaseDetails {
  problem?: Localized
  architecture?: ArchitectureLayer[]
  features?: Localized<string[]>
  outcome?: Localized
}

export interface ProjectImage {
  /** Ruta pública del WebP grande (1600 px de ancho como máximo). */
  src: string
  /** Ruta pública del WebP de 800 px. */
  srcSmall: string
  width: number
  height: number
  alt?: Localized
}

/** Versión anterior y versión nueva de la misma pantalla. */
export interface ProjectCompare {
  before: ProjectImage
  after: ProjectImage
}

/** Esquema compartido de portfolio-entry.json, más campos opcionales del portafolio. */
export interface PortfolioEntry {
  slug: string
  title: Localized
  summary: Localized
  category: Category
  code: 'public' | 'private'
  role: Localized
  stack: string[]
  highlights: Localized<string[]>
  links: { repo?: string; demo?: string; video?: string }
  images: string[]
  caseStudy?: Localized
  status: 'ready' | 'draft-needs-approval'
  year: number | string
  // Opcionales
  team?: Localized
  /** Un dato comprobable del caso, para la tarjeta del inicio. */
  proof?: Localized
  imageAlt?: Localized<string[]>
  case?: CaseDetails
  /** Lugar provisional mientras llega la entrada real. */
  placeholder?: boolean
}

/** Entrada lista para mostrar. */
export interface Project extends PortfolioEntry {
  media: ProjectImage[]
  /** JPG de 1200x630 para la vista previa al compartir el caso. */
  social?: string
  compare?: ProjectCompare
  /** HTML del caso de estudio en markdown, convertido al importar. */
  caseHtml?: Partial<Localized>
}
