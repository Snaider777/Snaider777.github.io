/** Título de sección. Sube desde detrás de una línea cuando entra en pantalla. */
export function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} data-reveal="" data-kind="heading" className="display text-[clamp(min(2rem,10vw),5.2vw,3.5rem)]">
      <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
        <span className="block">{title}</span>
      </span>
    </h2>
  )
}
