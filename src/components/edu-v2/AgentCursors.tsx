import * as React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CHATGPT_PATH, CLAUDE_PATH, GEMINI_PATH } from './aiLogos'

/*
  Agenci chodzą po systemie (prośba właściciela 1.12.2026: „agenci powinni chodzić po tym systemie”).
  Zamiast stojącego znaczka z logotypami trzy kursory jak współpracownicy w Figmie: ChatGPT, Claude i Gemini.
  Przy każdym kroku AI idą do elementu z klasą `demo-focus` (ten, nad którym AI właśnie pracuje), każdy w inny
  róg, z lekkim opóźnieniem jeden za drugim. Gdy nic nie jest podświetlone, rozchodzą się po ekranie i czekają.
*/
type Agent = { name: string; path: string; color: string; idle: [number, number] }
const AGENTS: Agent[] = [
  { name: 'ChatGPT', path: CHATGPT_PATH, color: '#0b0f1a', idle: [0.72, 0.9] },
  { name: 'Claude', path: CLAUDE_PATH, color: '#D97757', idle: [0.46, 0.86] },
  { name: 'Gemini', path: GEMINI_PATH, color: '#7c5fb0', idle: [0.18, 0.9] },
]

type Pt = { x: number; y: number }

export default function AgentCursors({ host, tick }: { host: React.RefObject<HTMLDivElement>; tick: string }) {
  const reduce = !!useReducedMotion()
  const [pts, setPts] = React.useState<Pt[] | null>(null)

  React.useEffect(() => {
    const place = () => {
      const box = host.current
      if (!box) return
      const W = box.clientWidth
      const H = Math.max(box.clientHeight, 320)
      const el = box.querySelector<HTMLElement>('.demo-focus')
      if (!el) {
        setPts(AGENTS.map((a) => ({ x: a.idle[0] * W, y: a.idle[1] * H })))
        return
      }
      const b = box.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      const L = r.left - b.left
      const T = r.top - b.top
      const clampX = (x: number) => Math.min(Math.max(x, 4), W - 110)
      // Czubek kursora na krawędzi elementu (górny prawy róg, lewy dół, środek dołu), etykiety poza treścią.
      setPts([
        { x: clampX(L + r.width * 0.62), y: Math.max(T - 18, 2) },
        { x: clampX(L + r.width * 0.36), y: T + r.height - 6 },
        { x: clampX(L + r.width * 0.78), y: T + r.height - 2 },
      ])
    }
    // Chwila na wejście nowych elementów sceny, potem jeszcze raz, gdy skończą się animacje wejścia.
    const t1 = window.setTimeout(place, 60)
    const t2 = window.setTimeout(place, 420)
    window.addEventListener('resize', place)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('resize', place)
    }
  }, [host, tick])

  if (!pts) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {AGENTS.map((a, i) => (
        <motion.div
          key={a.name}
          className="absolute left-0 top-0"
          initial={false}
          animate={{ x: pts[i].x, y: pts[i].y }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 18, mass: 0.9, delay: i * 0.12 }}
        >
          <svg width="18" height="20" viewBox="0 0 18 20" className="drop-shadow-[0_2px_3px_rgba(11,15,26,0.3)]">
            <path d="M1.5 1.5 16 9.2l-6.6 1.6-3.1 6.7L1.5 1.5Z" fill={a.color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="ml-4 mt-0.5 flex w-max opacity-[0.92] items-center gap-1.5 rounded-full py-1 pl-1.5 pr-2.5 text-[12px] font-semibold leading-none text-white shadow-[0_6px_16px_-6px_rgba(11,15,26,0.45)]" style={{ background: a.color }}>
            <span className="flex size-[18px] items-center justify-center rounded-full bg-white">
              <svg viewBox="0 0 24 24" className="size-3">
                <path fill={a.color} d={a.path} />
              </svg>
            </span>
            {a.name}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
