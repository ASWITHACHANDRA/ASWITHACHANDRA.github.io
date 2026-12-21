import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { TbArrowUpRight, TbDownload, TbMenu2, TbX } from 'react-icons/tb'
import { profile } from '../data'
import useActiveSection from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
]

const sectionIds = links.map((link) => link.id)

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  const floating = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-30 px-3 sm:px-5">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 h-0.5 origin-left bg-accent" />

      <div
        className={`mx-auto border transition-all duration-500 ${
          floating
            ? 'mt-3 max-w-5xl rounded-full border-line bg-paper/80 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'mt-0 max-w-6xl border-transparent'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-500 md:grid md:grid-cols-[auto_1fr_auto] ${
            floating ? 'h-14 px-2' : 'h-20 px-2'
          }`}
        >
          <a href="#top" className="group flex items-center gap-3 justify-self-start">
            <span className="relative shrink-0">
              <img
                src={profile.photo}
                alt=""
                className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-accent ring-offset-2 ring-offset-paper transition duration-300 group-hover:scale-105"
              />
              <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-paper bg-accent" />
            </span>
            <span className="leading-tight md:max-[900px]:hidden">
              <span className="block text-sm font-semibold transition group-hover:text-green-700">Aswitha Chandra</span>
              <span className="block font-mono text-[11px] tracking-wide text-neutral-500">Software Engineer</span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 justify-self-center rounded-full border border-line bg-white/70 p-1 whitespace-nowrap shadow-sm md:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors lg:px-4 ${
                  active === link.id ? 'text-white' : 'text-neutral-600 hover:bg-neutral-100 hover:text-ink'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 justify-self-end whitespace-nowrap">
            <a
              href={profile.resume}
              download
              title="Download resume"
              className="group hidden h-9 items-center gap-1.5 rounded-full border border-line bg-white/70 px-3.5 text-sm font-semibold text-neutral-700 transition hover:border-accent hover:text-green-700 min-[900px]:inline-flex"
            >
              <TbDownload className="h-4 w-4 transition group-hover:translate-y-0.5" />
              Resume
            </a>
            <a
              href="#contact"
              className="group hidden h-9 items-center gap-1 rounded-full bg-accent px-4 text-sm font-semibold text-black shadow-md shadow-green-200 transition hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg sm:inline-flex"
            >
              Let's talk
              <TbArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-accent md:hidden"
            >
              {open ? <TbX className="h-4.5 w-4.5" /> : <TbMenu2 className="h-4.5 w-4.5" />}
            </button>

            <ThemeToggle />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 bg-black/20 backdrop-blur-sm md:hidden"
          />
        )}
        {open && (
          <motion.nav
            key="menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-5xl overflow-y-auto rounded-3xl border border-line bg-paper p-3 shadow-xl shadow-black/5 md:hidden"
          >
            <ul>
              {[...links, { label: 'Contact', id: 'contact' }].map((link, i) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center gap-4 rounded-2xl px-4 py-3 transition hover:bg-green-50 ${
                      active === link.id ? 'bg-green-50' : ''
                    }`}
                  >
                    <span className="font-mono text-xs text-neutral-400">0{i + 1}</span>
                    <span className="font-serif text-xl">{link.label}</span>
                    <TbArrowUpRight className="ml-auto h-4 w-4 text-neutral-400 transition group-hover:text-green-600" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              download
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white"
            >
              <TbDownload className="h-4 w-4" />
              Download resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
