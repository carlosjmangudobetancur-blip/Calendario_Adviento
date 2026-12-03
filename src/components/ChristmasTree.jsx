
import AdventDay from './AdventDay'

function ChristmasTree({
  onDayClick,
  currentDay,
  openedDays
}) {
  const rows = [
    [1],
    [2, 3],
    [4, 5, 6],
    [7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20, 21],
    [22, 23, 24, 25, 26, 27, 28],
    [29, 30, 31]
  ]

  return (
    <div className="relative w-full max-w-md mx-auto py-6">

      <div
        className="
          absolute inset-x-0 top-4 bottom-12
          bg-gradient-to-b from-emerald-600
          via-emerald-800 to-emerald-950
          opacity-95
        "
        style={{
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
        }}
      />

      <div className="relative z-10 text-center text-4xl mb-4">
        ⭐
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3">

        {rows.map((row, index) => (
          <div
            key={index}
            className="flex justify-center gap-2 sm:gap-3"
          >
            {row.map((day) => {
              let status = 'locked'

              if (openedDays.includes(day)) {
                status = 'opened'
              } else if (day <= currentDay) {
                status = 'available'
              }

              return (
                <AdventDay
                  key={day}
                  day={day}
                  status={status}
                  onClick={() => onDayClick(day)}
                />
              )
            })}
          </div>
        ))}

      </div>

      <div className="relative z-10 flex justify-center mt-3">
        <div className="
          w-12 h-12 bg-amber-900
          rounded-b-lg border-x-4 border-amber-950
        " />
      </div>

    </div>
  )
}

export default ChristmasTree
