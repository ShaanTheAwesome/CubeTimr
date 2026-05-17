import { useState, useEffect, useRef, useCallback } from 'react'
import { formatTime } from '../utils/time'

type TimerState = 'IDLE' | 'HOLDING' | 'READY' | 'RUNNING' | 'STOPPED'

type Props = {
  onSolveComplete: (time: number) => void
}

const HOLD_THRESHOLD = 550 // ms

function Timer({ onSolveComplete }: Props) {
  const [timerState, setTimerState] = useState<TimerState>('IDLE')
  const [displayTime, setDisplayTime] = useState(0)

  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const startTime = useRef<number>(0)
  const animationFrame = useRef<number | null>(null)

  const tick = useCallback(() => {
    setDisplayTime(Date.now() - startTime.current)
    animationFrame.current = requestAnimationFrame(tick)
  }, [])

  const startRunning = useCallback(() => {
    startTime.current = Date.now()
    animationFrame.current = requestAnimationFrame(tick)
    setTimerState('RUNNING')
  }, [tick])

  const stopRunning = useCallback(() => {
    if (animationFrame.current) {
      cancelAnimationFrame(animationFrame.current)
      animationFrame.current = null
    }
    const finalTime = Date.now() - startTime.current
    setDisplayTime(finalTime)
    setTimerState('STOPPED')
    onSolveComplete(finalTime)
  }, [onSolveComplete])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      e.preventDefault()

      if (timerState === 'RUNNING') {
        stopRunning()
        return
      }

      if (timerState === 'IDLE' || timerState === 'STOPPED') {
        setTimerState('HOLDING')
        holdTimeout.current = setTimeout(() => {
          setTimerState('READY')
        }, HOLD_THRESHOLD)
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      e.preventDefault()

      if (timerState === 'HOLDING') {
        // Released too early, cancel
        if (holdTimeout.current) {
          clearTimeout(holdTimeout.current)
          holdTimeout.current = null
        }
        setTimerState('IDLE')
        return
      }

      if (timerState === 'READY') {
        if (holdTimeout.current) {
          clearTimeout(holdTimeout.current)
          holdTimeout.current = null
        }
        startRunning()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [timerState, stopRunning, startRunning])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current)
      if (holdTimeout.current) clearTimeout(holdTimeout.current)
    }
  }, [])

  const getTimerColor = () => {
    switch (timerState) {
      case 'HOLDING': return 'text-red-400'
      case 'READY':   return 'text-green-400'
      case 'RUNNING': return 'text-white'
      default:        return 'text-white'
    }
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`text-6xl font-mono font-bold tabular-nums transition-colors duration-150 ${getTimerColor()}`}>
        {formatTime(displayTime)}
      </div>
      <p className="text-sm text-gray-400">
        {timerState === 'IDLE' && 'Hold space to start'}
        {timerState === 'HOLDING' && 'Keep holding...'}
        {timerState === 'READY' && 'Release to start!'}
        {timerState === 'RUNNING' && 'Press space to stop'}
        {timerState === 'STOPPED' && 'Hold space for next solve'}
      </p>
    </div>
  )
}

export default Timer