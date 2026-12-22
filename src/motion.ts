import { useEffect, useState } from 'react'

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Aparición al desplazarse. El HTML llega visible: aquí solo se ocultan los bloques `data-reveal`
 * que están debajo de la pantalla, y cada uno se muestra una vez al entrar. Si este código no corre,
 * todo el contenido sigue a la vista.
 */
export function useReveal(path: string) {
  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return
    let observer: IntersectionObserver | undefined
    // Un cuadro después, cuando navigate() ya dejó el scroll en su lugar.
    const frame = requestAnimationFrame(() => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            const el = e.target as HTMLElement
            el.dataset.reveal = 'in'
            io.unobserve(el)
            // Al terminar se sueltan estas transiciones para no retrasar las de hover.
            window.setTimeout(() => {
              if (el.dataset.reveal === 'in') el.dataset.reveal = 'done'
            }, 2600)
          }
        },
        // El margen de arriba cuenta como visto lo que se saltó con un ancla o con la tecla Fin.
        { rootMargin: '100000px 0px 0px 0px' },
      )
      observer = io
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal], .prose-case > *')) {
        if (el.getBoundingClientRect().top < window.innerHeight) continue
        el.dataset.reveal = 'pending'
        io.observe(el)
      }
    })
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal="pending"]')) el.dataset.reveal = ''
    }
  }, [path])
}

let current = 0

/**
 * Aplica un cambio del DOM con la View Transitions API. `update` debe dejar el DOM listo de forma
 * síncrona (flushSync). Sin soporte, o con movimiento reducido, el cambio es inmediato.
 */
export function withTransition(kind: 'page' | 'filter', update: () => void) {
  if (reducedMotion() || !('startViewTransition' in document)) {
    update()
    return
  }
  const root = document.documentElement
  const id = ++current
  root.dataset.vt = kind
  const transition = document.startViewTransition(update)
  transition.ready.catch(() => {
    /* otra transición la reemplazó, el cambio ya se aplicó */
  })
  void transition.finished.finally(() => {
    if (id === current) delete root.dataset.vt
  })
}

/** Id de la sección que cruza el centro de la pantalla, o null. */
export function useActiveSection(ids: readonly string[], path: string): string | null {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id
          setActive((cur) => (e.isIntersecting ? id : cur === id ? null : cur))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => {
      io.disconnect()
      setActive(null)
    }
  }, [ids, path])
  return active
}
