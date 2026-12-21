import { TbBrain, TbCode, TbDatabase, TbLayout, TbSchool, TbServer, TbTools } from 'react-icons/tb'
import { skills } from '../data'
import Reveal from './Reveal'
import Section from './Section'
import { TechIcon } from './TechTag'

const groups = [
  { name: 'Frontend', Icon: TbLayout, span: 'md:col-span-2', primary: true },
  { name: 'Backend', Icon: TbServer },
  { name: 'Languages', Icon: TbCode },
  { name: 'Databases', Icon: TbDatabase },
  { name: 'Tools', Icon: TbTools },
  { name: 'Machine Learning', Icon: TbBrain },
  { name: 'Coursework', title: 'Core CS coursework', Icon: TbSchool, span: 'lg:col-span-2' },
]

function Skill({ name }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-paper px-3 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-white">
      <TechIcon name={name} className="h-5 w-5 shrink-0" />
      {name}
    </li>
  )
}

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ name, title, Icon, span = '', primary }, i) => (
          <Reveal key={name} delay={(i % 3) * 0.08} className={span}>
            <div className="card h-full p-6 hover:shadow-xl hover:shadow-green-200">
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl ${
                    primary ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">{title ?? name}</h3>
                {primary && (
                  <span className="ml-auto rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-800">
                    Primary focus
                  </span>
                )}
              </div>

              <ul className={`mt-5 grid gap-2 sm:grid-cols-2 ${span ? 'lg:grid-cols-3' : ''}`}>
                {skills[name].map((skill) => (
                  <Skill key={skill} name={skill} />
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
