import { motion } from 'framer-motion'
import { TbDownload } from 'react-icons/tb'
import { profile, projects, experience, education, certifications } from '../data'
import useClock from '../hooks/useClock'
import { contactLinks } from './contactLinks'
import Pulse from './Pulse'
import { ease } from './Reveal'

const headline = [
  <>Software engineer</>,
  <>building <em>reliable,</em></>,
  <><em>user-friendly</em> software</>,
  <>end to end.</>,
]

const stats = [
  { value: education[0].grade, label: 'CGPA at VIT-AP' },
  { value: experience.length, label: 'Internship' },
  { value: projects.length, label: 'Projects' },
  { value: certifications.length, label: 'Certifications' },
]

export default function Hero() {
  const time = useClock()

  return (
    <section id="top" className="mx-auto max-w-6xl overflow-x-clip px-5 pt-28 md:pt-36">
      <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-800"
          >
            <Pulse />
            Open to frontend & full-stack internships
          </motion.p>

          <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            {headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease }}
          >
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
              I'm Aswitha, a Computer Science student at VIT-AP University, graduating in 2027. I build
              full-stack web applications with React on the frontend and Node.js or FastAPI on the
              backend, and I've put that into practice during my internship at SmartEd.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
              >
                View projects
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-semibold transition hover:bg-ink hover:text-white"
              >
                <TbDownload className="h-4 w-4" />
                Download resume
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-600">
              {contactLinks.map(({ label, short, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noreferrer' })}
                    className="flex items-center gap-2 py-1 transition hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                    {short}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mx-auto w-64 text-center md:w-full md:max-w-xs">
          <div className="relative p-3">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-accent" />
            <motion.img
              src={profile.photo}
              alt={profile.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.8, delay: 0.4, ease }}
              className="relative aspect-square w-full rounded-full object-cover object-top shadow-2xl shadow-neutral-300 ring-8 ring-white"
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10"
          >
            <p className="text-xl font-semibold">{profile.name}</p>
            <p className="text-neutral-500">Software Engineer · VIT-AP '27</p>
            <p className="mt-1 font-mono text-xs text-neutral-500">
              {time} IST · {profile.location}
            </p>
          </motion.div>
        </div>
      </div>

      <motion.ul
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-16 grid grid-cols-2 border-y border-line md:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <li
            key={stat.label}
            className={`py-6 md:px-6 ${i > 0 ? 'md:border-l md:border-line' : 'md:pl-0'} ${i % 2 ? 'pl-6' : ''}`}
          >
            <p className="font-serif text-4xl">{stat.value}</p>
            <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
          </li>
        ))}
      </motion.ul>
    </section>
  )
}
