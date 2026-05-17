import type { Solve } from '../App'
import { formatTime } from '../utils/time'

type Props = {
  solves: Solve[]
  onClear: () => void
}

function calcAo(solves: Solve[], n: number): string {
  if (solves.length < n) return '-'

  const slice = solves.slice(0, n)
  const hasDNF = slice.filter(s => s.penalty === 'DNF')

  if (hasDNF.length > 1) return 'DNF'

  const times = slice.map(s => {
    if (s.penalty === 'DNF') return Infinity
    if (s.penalty === '+2') return s.time + 2000
    return s.time
  })

  // Remove best and worst for Ao5/Ao12
  times.sort((a, b) => a - b)
  const trimmed = times.slice(1, -1)
  const avg = trimmed.reduce((a, b) => a + b, 0) / trimmed.length

  return formatTime(avg)
}

function SolveList({ solves, onClear }: Props) {
  if (solves.length === 0) {
    return (
      <div className="text-center text-gray-500 text-sm mt-4">
        No solves yet
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      
      <div className="flex justify-between items-center">
        <span className="text-xs text-zinc-500">Session</span>
        <button
          onClick={onClear}
          className="text-xs text-zinc-600 hover:text-red-400 transition-colors duration-150 cursor-pointer"
        >
          Clear
        </button>
      </div>

      {/* Stats row */}
      <div className="flex justify-around text-center text-sm">
        <div>
          <p className="text-gray-400">Ao5</p>
          <p className="text-white font-mono">{calcAo(solves, 5)}</p>
        </div>
        <div>
          <p className="text-gray-400">Ao12</p>
          <p className="text-white font-mono">{calcAo(solves, 12)}</p>
        </div>
        <div>
          <p className="text-gray-400">Best</p>
          <p className="text-white font-mono">
            {formatTime(Math.min(...solves.filter(s => s.penalty !== 'DNF').map(s => s.time)))}
          </p>
        </div>
      </div>

      {/* Solve rows */}
      <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
        {solves.map((solve, index) => (
          <div key={solve.id} className="flex justify-between text-sm px-2 py-1 rounded bg-white/5">
            <span className="text-gray-400">#{solves.length - index}</span>
            <span className="text-white font-mono">
              {solve.penalty === 'DNF'
                ? 'DNF'
                : formatTime(solve.penalty === '+2' ? solve.time + 2000 : solve.time)}
              {solve.penalty === '+2' && <span className="text-yellow-400 ml-1">+2</span>}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}

export default SolveList