import { TbBriefcase, TbCalendar, TbMapPin } from 'react-icons/tb'
import { experience } from '../data'
import Reveal from './Reveal'
import Section from './Section'
import TechTag from './TechTag'

function Job({ job }) {
  return (
    <article className="card grid grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-[2fr_3fr]">
      <div className="relative bg-green-50 p-8 md:p-10">
        <div className="dots absolute inset-0 text-accent/25 [mask-image:linear-gradient(black,transparent)]" />
        <div className="relative">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-green-700 shadow-sm">
            <TbBriefcase className="h-7 w-7" />
          </span>

          <h3 className="mt-6 font-serif text-5xl tracking-tight">{job.company}</h3>
          <p className="mt-3 text-lg font-semibold">{job.role}</p>

          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-neutral-700 shadow-sm">
              <TbCalendar className="h-4 w-4 text-green-700" />
              {job.period}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-neutral-700 shadow-sm">
              <TbMapPin className="h-4 w-4 text-green-700" />
              {job.location}
            </span>
            <span className="rounded-full bg-accent px-3 py-1.5 font-semibold text-black">Internship</span>
          </div>
        </div>
      </div>

      <div className="p-8 md:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">What I did</p>

        <ol className="relative mt-6 space-y-6 border-l-2 border-green-200 pl-6">
          {job.work.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.08} className="relative text-neutral-700">
              <span className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-white bg-accent ring-4 ring-green-100" />
              {item}
            </Reveal>
          ))}
        </ol>

        <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
          {job.tech.map((name) => (
            <TechTag key={name} name={name} />
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked.">
      <div className="space-y-6">
        {experience.map((job) => (
          <Reveal key={job.company}>
            <Job job={job} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
