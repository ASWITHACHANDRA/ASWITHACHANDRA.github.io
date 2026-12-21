import {
  SiArduino, SiC, SiCss, SiFastapi, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb,
  SiMysql, SiNodedotjs, SiOpenjdk, SiPython, SiRaspberrypi, SiReact, SiTailwindcss,
} from 'react-icons/si'
import {
  TbApi, TbBinaryTree, TbBox, TbBrain, TbBrandVscode, TbChartDots3, TbCode, TbCpu,
  TbDatabase, TbDeviceMobile, TbNetwork, TbPlugConnected, TbRoute, TbSql,
} from 'react-icons/tb'

const icons = {
  React: [SiReact, '#149eca'],
  JavaScript: [SiJavascript, '#e8c400'],
  HTML: [SiHtml5, '#e34f26'],
  CSS: [SiCss, '#663399'],
  'Tailwind CSS': [SiTailwindcss, '#06b6d4'],
  'Responsive design': [TbDeviceMobile],
  'Node.js': [SiNodedotjs, '#5fa04e'],
  FastAPI: [SiFastapi, '#009688'],
  'REST APIs': [TbApi],
  WebSockets: [TbPlugConnected],
  'A* search': [TbRoute],
  Java: [SiOpenjdk, '#ed8b00'],
  Python: [SiPython, '#3776ab'],
  C: [SiC, '#a8b9cc'],
  SQL: [TbSql],
  MySQL: [SiMysql, '#4479a1'],
  MongoDB: [SiMongodb, '#47a248'],
  CNNs: [TbBrain],
  RNNs: [TbChartDots3],
  Arduino: [SiArduino, '#00878f'],
  'Raspberry Pi': [SiRaspberrypi, '#a22846'],
  Git: [SiGit, '#f05032'],
  GitHub: [SiGithub],
  'VS Code': [TbBrandVscode, '#007acc'],
  'Data Structures & Algorithms': [TbBinaryTree],
  'Operating Systems': [TbCpu],
  DBMS: [TbDatabase],
  'Computer Networks': [TbNetwork],
  OOP: [TbBox],
}

export function TechIcon({ name, className }) {
  const [Icon, color] = icons[name] ?? [TbCode]
  return <Icon className={className} style={{ color }} />
}

export default function TechTag({ name }) {
  return (
    <li className="flex items-center gap-1.5 rounded-lg border border-line bg-paper px-2.5 py-1 text-xs font-medium">
      <TechIcon name={name} className="h-3.5 w-3.5" />
      {name}
    </li>
  )
}
