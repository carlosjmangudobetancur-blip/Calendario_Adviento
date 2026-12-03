
import { Clock, Heart, Sparkles } from 'lucide-react'

function Countdown({ day, countdown, isAvailable }) {

  const format = (number) =>
    String(number).padStart(2, '0')

  return (
    <div className="
      max-w-md mx-auto
      bg-white/90
      rounded-3xl
      shadow-lg
      border border-rose-100
      p-6
      text-center
    ">

      <Heart
        size={25}
        fill="currentColor"
        className="mx-auto text-rose-400 mb-3"
      />

      <p className="
        uppercase tracking-[0.2em]
        text-xs text-rose-400
      ">
        Una sorpresa te espera
      </p>

      <h2 className="
        text-3xl font-bold mt-2
        text-[#593b46]
      ">
        Día {day ?? '31'}
      </h2>

      {isAvailable ? (
        <div className="mt-5">
          <Sparkles
            size={30}
            className="mx-auto text-yellow-500"
          />

          <p className="text-rose-500 font-semibold mt-2">
            ¡Tu sorpresa ya está disponible!
          </p>
        </div>
      ) : countdown ? (
        <>
          <p className="text-rose-400 mt-3 mb-5">
            Se podrá abrir en:
          </p>

          <div className="grid grid-cols-4 gap-2">

            {[
              { label: 'Días', value: countdown.days },
              { label: 'Horas', value: countdown.hours },
              { label: 'Minutos', value: countdown.minutes },
              { label: 'Segundos', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="
                  bg-rose-50 rounded-2xl
                  p-3
                "
              >
                <span className="
                  block text-2xl font-bold
                  text-rose-500
                ">
                  {format(item.value)}
                </span>

                <span className="
                  text-xs text-rose-300
                ">
                  {item.label}
                </span>
              </div>
            ))}

          </div>
        </>
      ) : (
        <p className="mt-4 text-rose-400">
          ¡Has llegado al final de nuestro calendario! ❤️
        </p>
      )}

      <div className="
        flex justify-center items-center
        gap-2 mt-5 text-xs text-rose-300
      ">
        <Clock size={14} />
        Cada día trae una nueva sorpresa
      </div>

    </div>
  )
}

export default Countdown
