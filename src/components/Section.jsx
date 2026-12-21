import { TbAsterisk } from 'react-icons/tb'
import Reveal from './Reveal'

export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <Reveal>
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
          <TbAsterisk className="h-4 w-4 text-accent" />
          {label}
        </p>
        {title && <h2 className="mt-6 font-serif text-4xl tracking-tight md:text-6xl">{title}</h2>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}
