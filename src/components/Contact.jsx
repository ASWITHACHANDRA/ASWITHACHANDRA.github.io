import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TbArrowUp, TbArrowUpRight, TbAsterisk, TbBrandGithub, TbBrandLeetcode, TbBrandLinkedin, TbCheck, TbCopy,
  TbDownload, TbMail,
} from 'react-icons/tb'
import { profile } from '../data'
import useClock from '../hooks/useClock'
import Reveal from './Reveal'
import { contactLinks } from './contactLinks'
import Pulse from './Pulse'

const pageLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
]

const socials = [
  { label: 'GitHub', href: profile.github, Icon: TbBrandGithub },
  { label: 'LinkedIn', href: profile.linkedin, Icon: TbBrandLinkedin },
  { label: 'LeetCode', href: profile.leetcode, Icon: TbBrandLeetcode },
]

const ribbon = [
  'Open to internships',
  'Software Engineer',
  'React',
  'Node.js',
  'FastAPI',
  'Graduating 2027',
  'Based in Amaravati, India',
]

const heading = 'font-mono text-xs uppercase tracking-[0.2em] text-neutral-400'
const underline =
  'bg-linear-to-r from-accent to-accent bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-all duration-300 hover:bg-[length:100%_1.5px] hover:text-ink'

export default function Contact() {
  const time = useClock()
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <footer id="contact" className="relative overflow-hidden bg-linear-to-b from-paper to-green-50">
      <div className="pointer-events-none absolute top-64 left-1/2 h-80 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative border-y border-green-200 bg-white py-4">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {ribbon.map((item) => (
                <li key={item} className="flex items-center gap-6 pr-6 font-serif text-xl whitespace-nowrap md:text-3xl">
                  {item}
                  <TbAsterisk className="h-5 w-5 text-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-10 md:pt-20">
        <Reveal>
          <div className="card grid grid-cols-1 overflow-hidden rounded-3xl shadow-xl lg:grid-cols-[3fr_2fr]">
            <div className="relative p-8 md:p-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                <Pulse />
                Available for internships
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
                Let's build something <em className="text-green-600">together.</em>
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">
                I'm looking for frontend and full-stack internship roles. If you think I'd be a good fit
                for your team, email or call me and I'll get back to you.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-transparent bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-neutral-700"
                >
                  <TbMail className="h-4 w-4" />
                  Email me
                  <TbArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                </a>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-transparent bg-accent px-6 py-3 text-sm font-semibold text-black shadow-md shadow-green-200 transition hover:-translate-y-0.5 hover:bg-green-400"
                >
                  <TbDownload className="h-4 w-4" />
                  Download resume
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-neutral-700 transition hover:border-accent hover:text-green-700"
                >
                  {copied ? <TbCheck className="h-4 w-4 text-green-600" /> : <TbCopy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              </div>
            </div>

            <div className="relative border-t border-green-200 bg-green-50 p-6 md:p-8 lg:border-t-0 lg:border-l">
              <div className="dots absolute inset-0 text-accent/20 [mask-image:linear-gradient(black,transparent)]" />
              <p className={`relative ${heading}`}>Reach me directly</p>
              <ul className="relative mt-5 space-y-3">
                {contactLinks.map(({ label, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external && { target: '_blank', rel: 'noreferrer' })}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-3.5 transition hover:translate-x-1 hover:border-green-300 hover:shadow-lg hover:shadow-green-100"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700 transition group-hover:bg-accent group-hover:text-black">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-neutral-500">{label}</span>
                        <span className="block truncate text-sm font-semibold">{value}</span>
                      </span>
                      <TbArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition group-hover:rotate-45 group-hover:text-ink" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={profile.photo}
                alt=""
                className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-accent ring-offset-2 ring-offset-paper"
              />
              <div>
                <p className="text-lg font-semibold">{profile.name}</p>
                <p className="text-sm text-neutral-500">Software Engineer · VIT-AP '27</p>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-neutral-600 transition hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className={heading}>Links</p>
            <ul className="mt-3 space-y-1 text-neutral-700">
              {pageLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`inline-block py-1 ${underline}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>Elsewhere</p>
            <ul className="mt-3 space-y-1 text-neutral-700">
              <li>
                <a href={profile.leetcode} target="_blank" rel="noreferrer" className={`group inline-flex items-center gap-1 py-1 ${underline}`}>
                  LeetCode
                  <TbArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
                </a>
              </li>
              <li>
                <a href={profile.source} target="_blank" rel="noreferrer" className={`group inline-flex items-center gap-1 py-1 ${underline}`}>
                  Source code of this site
                  <TbArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className={heading}>Local time</p>
            <div className="mt-4 inline-block rounded-2xl border border-line bg-white px-4 py-3 shadow-sm">
              <p className="flex items-center gap-2 font-mono text-lg font-medium">
                <Pulse />
                {time}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">IST · {profile.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-green-200 pt-6 text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="hidden md:block">Built with React, Tailwind CSS and Framer Motion</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full bg-ink py-2 pr-2 pl-4 font-semibold text-white transition hover:bg-accent hover:text-black"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
              <TbArrowUp className="h-4 w-4 transition group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="relative -mb-[0.18em] flex justify-center text-[22vw] leading-none font-semibold tracking-tighter select-none"
      >
        {'ASWITHA'.split('').map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: '40%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="bg-linear-to-b from-green-200 to-green-50 bg-clip-text text-transparent hover:from-accent hover:to-green-100"
          >
            {letter}
          </motion.span>
        ))}
      </p>
    </footer>
  )
}
