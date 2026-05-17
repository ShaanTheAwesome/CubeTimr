import { useState } from 'react'
import Scramble from './components/Scramble'
import Timer from './components/Timer'
import SolveList from './components/SolveList'
import { useSolves } from './hooks/useStorage'

export type Solve = {
  id: string
  time: number
  scramble: string
  date: number
  penalty?: '+2' | 'DNF'
}

function App() {
  const { solves, addSolve, clearSolves } = useSolves()
  const [currentScramble, setCurrentScramble] = useState('')

  const handleSolveComplete = (time: number) => {
    const solve: Solve = {
      id: crypto.randomUUID(),
      time,
      scramble: currentScramble,
      date: Date.now(),
    }
    addSolve(solve)
    setCurrentScramble('')
  }

  return (
    <div className="w-[400px] min-h-[560px] bg-zinc-900 text-white flex flex-col px-5 py-4 gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-semibold tracking-widest uppercase text-zinc-400">
          CubeTimr
        </h1>
        <span className="text-xs text-zinc-600">3×3</span>
      </div>
      <Scramble onScrambleReady={setCurrentScramble} scramble={currentScramble} />
      <div className="border-t border-zinc-800" />
      <div className="flex-1 flex items-center justify-center">
        <Timer onSolveComplete={handleSolveComplete} />
      </div>
      <div className="border-t border-zinc-800" />
      <SolveList solves={solves} onClear={clearSolves}/>

    </div>
  )
}

export default App