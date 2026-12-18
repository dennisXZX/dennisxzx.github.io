import { useEffect, useState } from 'react'

/** Formats a time the way the Windows 95 tray did: `9:05 AM`. */
function formatTime(date: Date): string {
  const hours = date.getHours()
  const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${hour12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`
}

/** The current time as tray-clock text, re-checked every second. */
export function useClock(): string {
  const [time, setTime] = useState(() => formatTime(new Date()))

  useEffect(() => {
    const timer = setInterval(() => setTime(formatTime(new Date())), 1000)
    return () => clearInterval(timer)
  }, [])

  return time
}
