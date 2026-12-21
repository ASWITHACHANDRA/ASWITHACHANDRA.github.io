import { AnimatePresence, motion } from 'framer-motion'
import { TbMoon, TbSun } from 'react-icons/tb'
import useTheme from '../hooks/useTheme'

export default function ThemeToggle() {
  const [dark, toggle] = useTheme()
  const Icon = dark ? TbSun : TbMoon

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line transition hover:border-accent hover:text-green-600"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? 'sun' : 'moon'}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className="h-4.5 w-4.5" />
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
