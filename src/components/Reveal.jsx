import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export default function Reveal({ as = 'div', children, delay = 0, className = '' }) {
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Tag>
  )
}
