
import { useState } from 'react'
import { Heart, Sparkles } from 'lucide-react'

import ChristmasTree from './components/ChristmasTree'
import Countdown from './components/Countdown'
import SurpriseModal from './components/SurpriseModal'

import { surprises } from './data/surprises'

import { useAdventCalendar } from './hooks/useAdventCalendar'
import useLocalStorage from './hooks/useLocalStorage'

function App() {
  const [openedDays, setOpenedDays] = useLocalStorage(
    'advent-opened-days',
    []
  )

  const {
    currentDay,
    nextAvailableDay,
    countdown,
    isAvailable
  } = useAdventCalendar(openedDays)

  

  

  const [selectedDay, setSelectedDay] = useState(null)

  const handleDayClick = (day) => {
    if (day > currentDay) return

    if (!openedDays.includes(day)) {
      setOpenedDays([...openedDays, day])
    }

    setSelectedDay(day)
  }

  return (
    <main className="
      min-h-screen
      bg-gradient-to-b from-[#fff5f5] to-[#ffe4e9]
      text-[#593b46]
      overflow-hidden
    ">
      <header className="text-center px-4 pt-10 pb-4">
        <Heart
          size={30}
          className="mx-auto text-rose-500 mb-3"
          fill="currentColor"
        />

        <p className="text-rose-400 tracking-[0.3em] text-xs uppercase">
          Una sorpresa para ti
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-3">
          Nuestro diciembre
        </h1>

        <p className="mt-3 text-rose-400">
          31 días, 31 razones para hacerte sonreír ❤️
        </p>
      </header>

      <section className="px-4 mt-6">
        <Countdown
          day={nextAvailableDay}
          countdown={countdown}
          isAvailable={isAvailable}
        />
      </section>

      <section className="text-center px-4 mt-6">
        <div className="
          inline-flex items-center gap-2
          bg-white/80 rounded-full px-5 py-3
          shadow-sm text-sm
        ">
          <Sparkles size={17} className="text-rose-400" />
          Elige un día y descubre una sorpresa
        </div>
      </section>

      <section className="px-3 mt-3 pb-8">
        <ChristmasTree
          onDayClick={handleDayClick}
          currentDay={currentDay}
          openedDays={openedDays}
        />
      </section>

      <footer className="text-center pb-8 text-rose-400 text-sm">
        Hecho con mucho amor ❤️
      </footer>

      {selectedDay !== null && (
        <SurpriseModal
          day={selectedDay}
          surprise={surprises[selectedDay]}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </main>
  )
}

export default App
