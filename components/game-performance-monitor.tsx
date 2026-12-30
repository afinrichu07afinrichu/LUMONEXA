'use client'

import { useEffect, useState } from 'react'

type MemoryPerformance = Performance & {
  memory?: {
    usedJSHeapSize: number
    jsHeapSizeLimit: number
  }
}

type Snapshot = {
  fps: number | null
  heapMb: number | null
  heapLimitMb: number | null
  longTasks: number
  supported: boolean
}

const EMPTY: Snapshot = {
  fps: null,
  heapMb: null,
  heapLimitMb: null,
  longTasks: 0,
  supported: false,
}

function mb(bytes: number) {
  return Math.round(bytes / 1024 / 1024)
}

export default function GamePerformanceMonitor() {
  const [open, setOpen] = useState(false)
  const [snapshot, setSnapshot] = useState<Snapshot>(EMPTY)

  useEffect(() => {
    if (!open) return

    let frame = 0
    let frames = 0
    let startedAt = 0
    let lastUpdate = 0
    let raf = 0
    let observer: PerformanceObserver | undefined

    const memoryPerformance = performance as MemoryPerformance
    const hasMemory = Boolean(memoryPerformance.memory)

    const sample = (now: number) => {
      if (document.visibilityState !== 'visible') {
        raf = requestAnimationFrame(sample)
        return
      }

      if (!startedAt) startedAt = now
      frames += 1

      if (now - lastUpdate >= 2000) {
        const elapsed = now - startedAt
        const fps = elapsed > 0 ? Math.round((frames * 1000) / elapsed) : 0
        const memory = memoryPerformance.memory

        setSnapshot((previous) => ({
          ...previous,
          fps,
          heapMb: memory ? mb(memory.usedJSHeapSize) : null,
          heapLimitMb: memory ? mb(memory.jsHeapSizeLimit) : null,
          supported: true,
        }))

        frames = 0
        startedAt = now
        lastUpdate = now
      }

      raf = requestAnimationFrame(sample)
    }

    if ('PerformanceObserver' in window) {
      try {
        observer = new PerformanceObserver((list) => {
          const count = list.getEntries().length
          if (count) setSnapshot((previous) => ({ ...previous, longTasks: previous.longTasks + count }))
        })
        observer.observe({ type: 'longtask', buffered: true })
      } catch {
        // Long Task entries are not supported in every browser.
      }
    }

    raf = requestAnimationFrame(sample)
    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
  }, [open])

  return (
    <section className="game-performance" aria-label="Game performance diagnostics">
      <button type="button" className="game-performance-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? 'Hide performance monitor' : 'Open performance monitor'}
      </button>
      {open && (
        <div className="game-performance-panel" role="status" aria-live="polite">
          <div><span>Estimated FPS</span><strong>{snapshot.fps ?? 'Measuring…'}</strong></div>
          <div><span>JS heap</span><strong>{snapshot.heapMb === null ? 'Not exposed' : `${snapshot.heapMb} MB`}</strong></div>
          <div><span>Heap limit</span><strong>{snapshot.heapLimitMb === null ? 'Not exposed' : `${snapshot.heapLimitMb} MB`}</strong></div>
          <div><span>Long tasks</span><strong>{snapshot.longTasks}</strong></div>
          <p>Browser diagnostics only. Thermal status, native memory, sustained device load and stability must be checked on the actual Android device.</p>
        </div>
      )}
    </section>
  )
}
