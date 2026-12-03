
import { useEffect, useState } from 'react'

function getCurrentAdventDay() {
   
  const now = new Date()

  const start = new Date(2026, 11, 1)
  const end = new Date(2026, 11, 31, 23, 59, 59)

  if (now < start) return 0
  if (now > end) return 31

  return now.getDate()
}

function getNextAvailableDay(openedDays, currentDay) {
  // Antes del 1 de diciembre
  if (currentDay === 0) return 1

  // Buscar días que ya deberían estar disponibles
  for (let day = 1; day <= currentDay; day++) {
    if (!openedDays.includes(day)) {
      return day
    }
  }

  // Si ya abrió todos los días disponibles,
  // esperar al siguiente día
  if (currentDay < 31) {
    return currentDay + 1
  }

  return null
}

function getCountdown(targetDay) {
  if (targetDay === null) return null

  const now = new Date()

  const targetDate = new Date(
    2026,
    11,
    targetDay,
    0,
    0,
    0
  )

  const difference = targetDate - now

  if (difference <= 0) return null

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),
    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),
    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    )
  }
}

export function useAdventCalendar(openedDays = []) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const currentDay = getCurrentAdventDay()

  const nextAvailableDay = getNextAvailableDay(
    openedDays,
    currentDay
  )

  const isAvailable =
    nextAvailableDay !== null &&
    nextAvailableDay <= currentDay

  const countdown = isAvailable
    ? null
    : getCountdown(nextAvailableDay)

  return {
    currentDay,
    nextAvailableDay,
    countdown,
    isAvailable,
    now
  }
}
