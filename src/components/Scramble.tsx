import { useEffect } from "react"

const MOVES = ['U', 'D', 'R', 'L', 'F', 'B']
const SUFFIXES = ['', "'", '2']

function generateScramble(length = 15): string {
  const scramble: string[] = []
  let lastMove = ''
  let secondLastMove = ''

  while (scramble.length < length) {
    // Second last move shouldn't be there?
    const available = MOVES.filter(m => m !== lastMove && m !== secondLastMove)
    const move = available[Math.floor(Math.random() * available.length)]
    const suffix = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)]
    scramble.push(move + suffix)
    secondLastMove = lastMove
    lastMove = move
  }

  return scramble.join(' ')
}

type Props = {
  scramble: string
  onScrambleReady: (scramble: string) => void
}

function Scramble({ scramble, onScrambleReady }: Props) {
  useEffect(() => {
    if (!scramble) {
      onScrambleReady(generateScramble())
    }
  }, [scramble])

  const handleNew = () => onScrambleReady(generateScramble())

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-center text-sm font-mono tracking-wider leading-relaxed text-zinc-200">
        {scramble}
      </p>
      <button
        onClick={handleNew}
        className="text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-700 hover:border-zinc-500 rounded px-3 py-1 transition-colors duration-150 cursor-pointer"
      >
        New scramble
      </button>
    </div>
  )
}

export default Scramble