
import { Lock, Heart } from 'lucide-react'

function AdventDay({ day, status, onClick }) {
  const isOpen = status === 'opened'
  const isAvailable = status === 'available'

  return (
    <button
      onClick={onClick}
      disabled={status === 'locked'}
      className={`
        relative flex items-center justify-center
        w-9 h-9 sm:w-12 sm:h-12
        rounded-full border-2 shadow-md
        transition-all duration-300
        ${
          isOpen
            ? 'bg-rose-400 border-rose-200 text-white'
            : isAvailable
            ? 'bg-[#d9a441] border-yellow-200 text-white hover:scale-110'
            : 'bg-emerald-950 border-emerald-500 text-white opacity-80'
        }
      `}
    >
      <span className="font-bold text-sm">{day}</span>

      {isOpen && (
        <Heart
          size={10}
          fill="currentColor"
          className="absolute -top-1 -right-1"
        />
      )}

      {status === 'locked' && (
        <Lock
          size={9}
          className="absolute -bottom-1 -right-1 text-yellow-200"
        />
      )}
    </button>
  )
}

export default AdventDay
