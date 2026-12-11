import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, homePath, useRouter, withLang } from '../router'
import { dict } from '../i18n'

const sections = ['projects', 'about', 'experience', 'skills', 'contact'] as const

export function Header() {
  const { route } = useRouter()
  const t = dict[route.lang]
  const other = route.lang === 'en' ? 'es' : 'en'
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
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
  }

  const base = route.name === 'home' ? '' : homePath(route.lang)
  const links = sections.map((id) => ({ id, href: `${base}#${id}`, label: t.nav[id] }))

  const navLink =
    'rounded-md px-3 py-2 text-sm font-medium text-muted-fg transition-colors hover:text-fg hover:bg-muted'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={homePath(route.lang)}
          className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg bg-fg font-mono text-sm font-medium text-bg"
          >
            SG
          </span>
          <span className="sr-only sm:not-sr-only">Snaider Granadino</span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className={navLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={withLang(route, other)}
            hrefLang={other}
            lang={other}
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-md px-3 font-mono text-sm font-medium text-muted-fg transition-colors hover:bg-muted hover:text-fg"
          >
            {t.langShort}
            <span className="sr-only"> {t.langSwitch}</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-muted-fg transition-colors hover:bg-muted hover:text-fg"
            aria-label={dark ? t.theme.toLight : t.theme.toDark}
          >
            <Sun className="hidden size-5 dark:block" aria-hidden="true" />
            <Moon className="size-5 dark:hidden" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-muted-fg transition-colors hover:bg-muted hover:text-fg md:hidden"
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
        className={`border-t border-border bg-bg md:hidden ${open ? 'block' : 'hidden'}`}
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
          {links.map((l) => (
            <li key={l.id}>
              <Link href={l.href} className={`${navLink} block py-3 text-base`} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
