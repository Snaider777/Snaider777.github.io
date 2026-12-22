import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, homePath, routePath, useRouter, withLang } from '../router'
import { dict } from '../i18n'
import { useActiveSection } from '../motion'

const sections = ['projects', 'about', 'experience', 'skills', 'contact'] as const

/** El color de la barra del navegador sigue al tema elegido, no solo al del sistema. */
function paintBrowserBar() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
  for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute('content', bg)
}

export function Header() {
  const { route } = useRouter()
  const t = dict[route.lang]
  const other = route.lang === 'en' ? 'es' : 'en'
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState<boolean | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(sections, routePath(route))

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    paintBrowserBar()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function toggleTheme() {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* almacenamiento bloqueado, el cambio dura solo esta visita */
    }
    setDark(next)
    paintBrowserBar()
  }

  const base = route.name === 'home' ? '' : homePath(route.lang)
  const links = sections.map((id) => ({
    id,
    href: `${base}#${id}`,
    label: t.nav[id],
    current: active === id ? ('location' as const) : undefined,
  }))
  const tool =
    'inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-md text-muted-fg transition-colors hover:bg-muted hover:text-fg'

  return (
    <header className="site-header sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={homePath(route.lang)} className="flex min-h-11 items-center gap-2.5 rounded-md">
          <span aria-hidden="true" className="display grid size-9 place-items-center rounded-md bg-accent-btn text-sm text-on-accent">
            SG
          </span>
          <span className="title sr-only sm:not-sr-only">Snaider Granadino</span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link href={l.href} aria-current={l.current} className="nav-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link href={withLang(route, other)} hrefLang={other} lang={other} className={`${tool} px-3 text-sm font-semibold`}>
            {t.langShort}
            <span className="sr-only"> {t.langSwitch}</span>
          </Link>
          <button type="button" onClick={toggleTheme} className={tool} aria-label={dark ? t.theme.toLight : t.theme.toDark}>
            <Sun className="hidden size-5 dark:block" aria-hidden="true" />
            <Moon className="size-5 dark:hidden" aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`${tool} md:hidden`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.closeMenu : t.menu}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={t.mainNav}
        className={`border-t border-border bg-bg md:hidden ${open ? 'menu-in block' : 'hidden'}`}
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
          {links.map((l) => (
            <li key={l.id}>
              <Link href={l.href} aria-current={l.current} className="nav-link py-3 text-lg" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <span aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-0.5 bg-ember" />
    </header>
  )
}
