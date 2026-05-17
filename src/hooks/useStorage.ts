import { useState, useEffect } from 'react'
import type { Solve } from '../App'

export function useSolves() {
  const [solves, setSolves] = useState<Solve[]>([])

  // Load from storage on mount
  useEffect(() => {
    chrome.storage.local.get('solves', (result) => {
      if (result.solves) {
        setSolves(result.solves as Solve[])
      }
    })
  }, [])


  // Save to storage whenever solves change
  useEffect(() => {
    if (solves.length > 0) {
      chrome.storage.local.set({ solves })
    }
  }, [solves])

  const addSolve = (solve: Solve) => {
    setSolves(prev => [solve, ...prev])
  }

  const clearSolves = () => {
    setSolves([])
    chrome.storage.local.remove('solves')
  }

  return { solves, addSolve, clearSolves }
}