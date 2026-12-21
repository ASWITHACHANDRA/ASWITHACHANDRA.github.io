import {
  TbApi, TbArrowUpRight, TbBriefcase, TbComponents, TbDevices, TbMapPin, TbQuote, TbSchool, TbStack2,
} from 'react-icons/tb'
import { profile } from '../data'
import Reveal from './Reveal'
import Section from './Section'

const facts = [
  { Icon: TbMapPin, text: profile.location },
  { Icon: TbSchool, text: "B.Tech CSE, VIT-AP '27" },
  { Icon: TbBriefcase, text: 'Interned at SmartEd' },
]

const focus = [
  { Icon: TbDevices, title: 'Responsive layouts', text: 'Pages that work on phones, tablets and desktops.' },
  { Icon: TbComponents, title: 'Reusable components', text: 'React components built once and used across pages.' },
  { Icon: TbApi, title: 'API integration', text: 'Wiring the UI up to REST APIs and real data.' },
  { Icon: TbStack2, title: 'Backend when needed', text: 'Node.js and FastAPI for my own projects.' },
]

export default function About() {
  return (
    <Section id="about" label="About" title="A bit about me.">
      <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
        <Reveal>
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-green-300 bg-green-50 p-8 shadow-lg shadow-green-100 md:p-10">
            <div className="dots absolute inset-0 text-accent/20 [mask-image:linear-gradient(black,transparent)]" />
            <TbQuote className="relative h-12 w-12 text-accent" />
            <p className="relative mt-4 font-serif text-3xl leading-snug italic md:text-4xl">
              I care about interfaces that are fast, accessible and easy to use.
            </p>

            <ul className="relative mt-auto space-y-3 pt-10">
              {facts.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-green-700 shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="space-y-5 text-lg leading-relaxed text-neutral-600">
            <p>
              Most of my work is on the frontend with React and JavaScript: building responsive
              layouts, reusable components and wiring them up to APIs. During my internship at
              SmartEd I worked on exactly that, on a real team with code reviews.
            </p>
            <p>
              I've also gone further down the stack when a project needed it, with Node.js and
              FastAPI backends, and tried things outside the browser too, like a CNN-RNN model for
              handwriting and a GPS safety wearable.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {focus.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg hover:shadow-green-100"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700 transition group-hover:bg-accent group-hover:text-black">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-semibold">{title}</p>
                <p className="mt-1 text-sm text-neutral-500">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
            >
              Say hello
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-semibold transition hover:bg-ink hover:text-white"
            >
              Resume
              <TbArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
