import { motion } from 'framer-motion'
import {
  TbBook, TbBrandAws, TbBriefcase, TbCalendar, TbCertificate, TbCloud, TbRosetteDiscountCheck, TbSchool,
} from 'react-icons/tb'
import { education, certifications } from '../data'
import Reveal from './Reveal'
import Section from './Section'

const issuers = {
  Oracle: { Icon: TbCloud, bg: 'bg-red-50', text: 'text-red-600', bar: 'bg-red-500' },
  AWS: { Icon: TbBrandAws, bg: 'bg-orange-50', text: 'text-orange-600', bar: 'bg-orange-500' },
  SmartEd: { Icon: TbBriefcase, bg: 'bg-green-50', text: 'text-green-700', bar: 'bg-accent' },
}

function CertificationCard({ cert }) {
  const { Icon, bg, text, bar } = issuers[cert.from]

  return (
    <div className="card group relative h-full overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-green-200">
      <div className={`h-1.5 ${bar}`} />
      <Icon
        aria-hidden="true"
        className={`absolute -right-6 -bottom-6 h-36 w-36 opacity-[0.05] transition duration-500 group-hover:-rotate-12 ${text}`}
      />

      <div className="relative flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <span className={`grid h-14 w-14 place-items-center rounded-2xl transition group-hover:scale-110 ${bg} ${text}`}>
            <Icon className="h-7 w-7" />
          </span>
          <TbRosetteDiscountCheck className="h-6 w-6 text-accent" />
        </div>

        <p className={`mt-5 text-xs font-semibold uppercase tracking-wider ${text}`}>{cert.kind}</p>
        <h4 className="mt-1.5 text-lg font-semibold leading-snug">{cert.name}</h4>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm">
            <span className="text-neutral-500">
              Issued by <span className="font-semibold text-ink">{cert.from}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-xs text-neutral-600">
              <TbCalendar className="h-3.5 w-3.5" />
              {cert.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function gradePercent({ grade, gradeLabel }) {
  const value = parseFloat(grade)
  return gradeLabel === 'CGPA' ? value * 10 : value
}

function EducationCard({ item, current }) {
  const Icon = current ? TbSchool : TbBook

  return (
    <div className="card flex h-full flex-col p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-200 md:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-green-50 text-green-700">
          <Icon className="h-6 w-6" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-xs text-neutral-600">
          <TbCalendar className="h-3.5 w-3.5" />
          {item.years}
        </span>
        {current && (
          <span className="ml-auto rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
            Currently studying
          </span>
        )}
      </div>

      <h3 className={`mt-6 font-semibold tracking-tight ${current ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
        {item.course}
      </h3>
      <p className="mt-1 text-neutral-500">{item.school}</p>

      <div className="mt-auto pt-8">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">{item.gradeLabel}</span>
          <span className="font-serif text-3xl">
            {item.grade}
            {item.gradeLabel === 'CGPA' && <span className="text-lg text-neutral-400"> / 10</span>}
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: `${gradePercent(item)}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <Section id="education" label="Education" title="Where I learned.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.course} delay={i * 0.1} className={i === 0 ? 'md:col-span-2' : ''}>
            <EducationCard item={item} current={i === 0} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-16 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
            <TbCertificate className="h-5 w-5" />
          </span>
          <h3 className="text-2xl font-semibold tracking-tight">Certifications</h3>
          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-mono text-xs text-neutral-600">
            {certifications.length}
          </span>
        </div>
      </Reveal>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal as="li" key={cert.name} delay={(i % 2) * 0.1}>
            <CertificationCard cert={cert} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
