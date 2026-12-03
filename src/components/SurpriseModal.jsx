
import {
  Heart,
  Gift,
  Music,
  Image as ImageIcon,
  Video,
  Ticket,
  X,
  Sparkles
} from 'lucide-react'

function SurpriseModal({ day, surprise, onClose }) {
  if (!surprise) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-3xl p-7 max-w-sm w-full text-center">
          <Heart
            size={35}
            fill="currentColor"
            className="mx-auto text-rose-400"
          />

          <h2 className="text-2xl font-bold mt-4 text-rose-500">
            Día {day}
          </h2>

          <p className="mt-3 text-gray-500">
            Esta sorpresa todavía está siendo preparada. ❤️
          </p>

          <button
            onClick={onClose}
            className="mt-6 bg-rose-400 text-white px-6 py-2 rounded-full"
          >
            Cerrar
          </button>
        </div>
      </div>
    )
  }

  const icons = {
    message: Heart,
    coupon: Ticket,
    music: Music,
    photo: ImageIcon,
    video: Video
  }

  const Icon = icons[surprise.type] || Gift

  return (
    <div className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/60 backdrop-blur-sm
      p-4
    ">
      <div className="
        relative w-full max-w-md
        max-h-[90vh] overflow-y-auto
        bg-white rounded-3xl
        shadow-2xl p-6 sm:p-8
        text-center
      ">
        <button
          onClick={onClose}
          className="
            absolute top-4 right-4
            text-rose-300 hover:text-rose-500
            transition
          "
          aria-label="Cerrar sorpresa"
        >
          <X size={24} />
        </button>

        <Sparkles
          size={25}
          className="mx-auto text-yellow-500 mb-3"
        />

        <p className="text-xs uppercase tracking-widest text-rose-300">
          Una sorpresa para ti
        </p>

        <div className="
          w-16 h-16 mx-auto mt-4
          rounded-full bg-rose-100
          flex items-center justify-center
          text-rose-400
        ">
          <Icon size={30} />
        </div>

        <h2 className="text-2xl font-bold text-rose-500 mt-4">
          {surprise.title}
        </h2>

        <p className="text-sm text-rose-300 mt-2">
          Día {day} de diciembre
        </p>

        {surprise.type === 'message' && (
          <p className="
            mt-6 p-5 rounded-2xl
            bg-rose-50 text-[#593b46]
            leading-relaxed whitespace-pre-line
          ">
            {surprise.content}
          </p>
        )}

        {surprise.type === 'coupon' && (
          <div className="
            mt-6 p-6 rounded-2xl
            border-2 border-dashed border-rose-300
            bg-rose-50
          ">
            <Gift
              size={35}
              className="mx-auto text-rose-400 mb-3"
            />

            <p className="text-[#593b46] leading-relaxed">
              {surprise.description}
            </p>

            <p className="mt-4 text-xs uppercase tracking-widest text-rose-400">
              Válido por mucho amor ❤️
            </p>
          </div>
        )}

        {surprise.type === 'music' && (
          <div className="mt-6">
            <p className="text-gray-500 mb-4">
              {surprise.description}
            </p>

            <audio
              controls
              className="w-full"
              src={surprise.file}
            >
              Tu navegador no puede reproducir este audio.
            </audio>
          </div>
        )}

        {surprise.type === 'photo' && (
          <div className="mt-6">
            <p className="text-gray-500 mb-4">
              {surprise.description}
            </p>

            <img
              src={surprise.file}
              alt={surprise.title}
              className="w-full rounded-2xl shadow-md"
            />
          </div>
        )}

        {surprise.type === 'video' && (
          <div className="mt-6">
            <p className="text-gray-500 mb-4">
              {surprise.description}
            </p>

            <video
              controls
              playsInline
              className="w-full rounded-2xl shadow-md"
              src={surprise.file}
            >
              Tu navegador no puede reproducir este video.
            </video>
          </div>
        )}

        <button
          onClick={onClose}
          className="
            mt-7 bg-rose-400
            hover:bg-rose-500
            text-white font-semibold
            px-8 py-3 rounded-full
            transition
          "
        >
          Cerrar sorpresa ❤️
        </button>
      </div>
    </div>
  )
}

export default SurpriseModal
