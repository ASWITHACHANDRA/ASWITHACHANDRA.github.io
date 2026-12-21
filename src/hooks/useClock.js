import { useEffect, useState } from 'react'

export default function useClock(timeZone = 'Asia/Kolkata') {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return now.toLocaleTimeString('en-GB', { timeZone, hour12: false })
}
