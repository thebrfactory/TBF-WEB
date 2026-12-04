'use client'

// =============================================================================
// TIMER DO PITCH 5.0: cronômetro progressivo, 00:00 a 10:00, mm:ss.
// Canto inferior esquerdo (o direito é do passador), dentro do respiro de
// rodapé que toda cena já reserva (`--p3-foot`).
//
// 5.0 (CHANGES #01 PITCH):
//   1. A cada minuto cheio pisca uma sombra nas bordas da tela, discreta, sem
//      capturar clique. Minutos 1 a 3 verde; do 4 ao 5 laranja; do 6 em diante
//      vermelho.
//   2. Clicar no tempo pausa; clicar de novo retoma.
//
// QUANDO COMEÇA: no primeiro avanço do deck (rolagem, seta, PageDown) ou no
// primeiro clique no tempo. O tempo é medido por `Date.now()` (acumulado +
// trecho corrente), então aba em segundo plano não atrasa o relógio.
// Chegou a 10:00 para e fica em 10:00. Fixed por CSS: fora do fluxo das cenas.
// =============================================================================

import { useCallback, useEffect, useRef, useState } from 'react'
import { TIMER_SECONDS } from '@/content/pitch/v5-scenes'

const GREEN = 'rgba(52, 211, 120, 0.42)'
const ORANGE = 'rgba(255, 106, 0, 0.46)'
const RED = 'rgba(239, 52, 52, 0.5)'

function format(total: number) {
  const s = Math.max(0, total)
  const mm = String(Math.floor(s / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

function toneOf(minute: number) {
  if (minute >= 6) return RED
  if (minute >= 4) return ORANGE
  return GREEN
}

export function DeckTimer() {
  const [elapsedS, setElapsedS] = useState(0)
  const [paused, setPaused] = useState(false)
  const [flash, setFlash] = useState<{ key: number; color: string } | null>(null)
  // Tempo já fechado (ms) e o instante em que o trecho corrente começou.
  const accMs = useRef(0)
  const runSince = useRef<number | null>(null)
  const started = useRef(false)
  const lastMinute = useRef(0)

  const tick = useCallback(() => {
    const total = accMs.current + (runSince.current !== null ? Date.now() - runSince.current : 0)
    const shown = Math.min(TIMER_SECONDS, Math.floor(total / 1000))
    setElapsedS(shown)
    const minute = Math.floor(shown / 60)
    if (minute > lastMinute.current) {
      lastMinute.current = minute
      setFlash({ key: minute, color: toneOf(minute) })
    }
    if (shown >= TIMER_SECONDS) {
      accMs.current = TIMER_SECONDS * 1000
      runSince.current = null
    }
  }, [])

  const begin = useCallback(() => {
    if (started.current) return
    started.current = true
    runSince.current = Date.now()
  }, [])

  useEffect(() => {
    const interval = setInterval(tick, 250)
    const onScroll = () => {
      if (window.scrollY > 24) begin()
    }
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(e.key)) begin()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      clearInterval(interval)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [tick, begin])

  const toggle = () => {
    if (!started.current) {
      begin()
      return
    }
    if (runSince.current !== null) {
      accMs.current += Date.now() - runSince.current
      runSince.current = null
      setPaused(true)
    } else if (accMs.current < TIMER_SECONDS * 1000) {
      runSince.current = Date.now()
      setPaused(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className={`p5-timer${paused ? ' p5-timer--paused' : ''}`}
        onClick={toggle}
        aria-label={paused ? 'Resume timer' : 'Pause timer'}
        aria-pressed={paused}
      >
        {format(elapsedS)}
      </button>
      {flash ? (
        <div
          key={flash.key}
          className="p5-flash"
          aria-hidden="true"
          style={{ '--p5-flash': flash.color } as React.CSSProperties}
        />
      ) : null}
    </>
  )
}
