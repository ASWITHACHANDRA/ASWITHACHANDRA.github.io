import {
  TbAmbulance, TbArrowUpRight, TbBrandGithub, TbCircleCheckFilled, TbMusic, TbShieldHeart, TbWriting,
} from 'react-icons/tb'
import { profile, projects } from '../data'
import Reveal from './Reveal'
import Section from './Section'
import TechTag from './TechTag'

const looks = {
  'Web App': { Icon: TbMusic, bg: 'bg-violet-50', text: 'text-violet-700' },
  'Real-time System': { Icon: TbAmbulance, bg: 'bg-rose-50', text: 'text-rose-700' },
  'Machine Learning': { Icon: TbWriting, bg: 'bg-sky-50', text: 'text-sky-700' },
  'IoT / Hardware': { Icon: TbShieldHeart, bg: 'bg-amber-50', text: 'text-amber-700' },
}

function ProjectCard({ project, index }) {
  const { Icon, bg, text } = looks[project.category]

  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-green-200">
      <div className={`relative flex items-center justify-between px-6 py-5 ${bg}`}>
        <div className="dots absolute inset-0 text-black/10" />
        <div className="relative flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white shadow-sm transition group-hover:scale-110">
            <Icon className={`h-6 w-6 ${text}`} />
          </span>
          <div>
            <p className={`text-xs font-semibold uppercase tracking-wider ${text}`}>{project.category}</p>
            <p className="font-mono text-xs text-neutral-500">Project {String(index + 1).padStart(2, '0')}</p>
          </div>
        </div>
        {project.github && (
          <span className="relative rounded-full bg-white px-2.5 py-1 text-xs font-medium text-neutral-600 shadow-sm">
            Open source
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-1 font-serif italic text-neutral-500">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-neutral-600">{project.description}</p>

        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm text-neutral-700">
              <TbCircleCheckFilled className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-2 border-t border-line pt-5">
            {project.tech.map((name) => (
              <TechTag key={name} name={name} />
            ))}
          </ul>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700"
            >
              <TbBrandGithub className="h-4 w-4" />
              View on GitHub
              <TbArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
          ) : (
            <p className="mt-5 text-sm text-neutral-500">Academic project</p>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" label="Selected work" title="Things I've built.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.15}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 flex items-center justify-between rounded-2xl border border-dashed border-green-300 px-6 py-5 text-sm font-semibold transition hover:border-accent hover:bg-green-50"
        >
          <span className="flex items-center gap-3">
            <TbBrandGithub className="h-5 w-5" />
            See all my repositories on GitHub
          </span>
          <TbArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" />
        </a>
      </Reveal>
    </Section>
  )
}
