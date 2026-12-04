import * as React from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { GraduationCap, Rocket, ScanSearch } from 'lucide-react'
import { nb } from './primitives'

/*
  Stos powiadomień pod przyciskami w pierwszym ekranie (prośba właściciela 4.12.2026: „tu bym coś widział,
  ale żeby nie było cringe… system, ale jak silnik powiadomień, design jak na iPhonie”).
  Wygląd jak powiadomienia na ekranie blokady iOS: szklany baner, ikona aplikacji, nazwa i czas, tytuł, treść.
  Co kilka sekund od góry wjeżdża nowe zdarzenie, dwa starsze chowają się pod spodem jak w iOS.
*/
// Powiadomienia = lewary właściciela (4.12.2026: „niech tutaj będą wypisane moje lewary”), każdy z innym symbolem.
// Czas wdrożenia 30 dni wybrał właściciel 4.12.2026 (w umowach bywa dłużej: 6–8 tygodni, 60, 90 dni).
type Note = { title: string; body: string; icon: React.ElementType; color: string }
const NOTES: Note[] = [
  { title: 'Wdrożenie w 30 dni', body: 'Od rozmowy do działającego systemu w Twojej placówce w miesiąc.', icon: Rocket, color: '#2563eb' },
  { title: 'Analiza procesów do samego dna', body: 'Rozkładam każdy proces na kroki i liczę, gdzie naprawdę ucieka czas. Dopiero potem dobieram AI.', icon: ScanSearch, color: '#7c3aed' },
  { title: 'Sam prowadzę placówkę edukacyjną', body: 'Moja szkoła korepetycji Sigma Study działa na tym systemie na co dzień.', icon: GraduationCap, color: '#059669' },
]
const EVERY = 3.4

// Cień także w górę (na ilustrację), cienka obwódka i prawie pełna biel: baner wyraźnie odcina się od tła (uwaga 4.12.2026).
// Schowane pod spodem banery pokazują tylko brzeg (jak w iOS), więc ich treść jest niewidoczna.
function Banner({ n, time, hidden }: { n: Note; time: string; hidden: boolean }) {
  return (
    <div className="flex items-start gap-3 rounded-[22px] bg-white/[0.94] px-3.5 py-3 text-left shadow-[0_0_0_1px_rgba(46,30,107,0.10),0_-18px_36px_-12px_rgba(46,30,107,0.42),0_-2px_6px_-2px_rgba(46,30,107,0.10),0_8px_16px_-8px_rgba(46,30,107,0.14),0_28px_52px_-16px_rgba(76,45,170,0.32),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl">
      <div className={`flex min-w-0 flex-1 items-start gap-3 transition-opacity duration-200 ${hidden ? 'opacity-0' : 'opacity-100'}`}>
      <span className="mt-0.5 flex size-[38px] shrink-0 items-center justify-center rounded-[10px]" style={{ background: `${n.color}1f` }}>
        <n.icon className="size-5" style={{ color: n.color }} strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center justify-between gap-2 text-[0.75rem] font-medium uppercase tracking-[0.02em] text-[#6b6880]">
          <span>Mozart Way</span>
          <span className="normal-case tracking-normal">{time}</span>
        </p>
        <p className="mt-0.5 truncate text-[0.9375rem] font-semibold leading-snug text-[var(--ink)]">{n.title}</p>
        <p className="line-clamp-2 text-[0.875rem] leading-snug text-[#3a3846]">{nb(n.body)}</p>
      </div>
      </div>
    </div>
  )
}

export default function NotificationStack({ className = 'mt-12 lg:mt-14' }: { className?: string }) {
  const reduce = !!useReducedMotion()
  const root = React.useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.3 })
  const [k, setK] = React.useState(0)

  React.useEffect(() => {
    if (reduce || !inView) return
    const t = window.setInterval(() => setK((v) => v + 1), EVERY * 1000)
    return () => window.clearInterval(t)
  }, [reduce, inView])

  // Na wierzchu najnowsze (k), pod spodem dwa starsze.
  const shown = [0, 1, 2].map((d) => ({ id: k - d, note: NOTES[(((k - d) % NOTES.length) + NOTES.length) % NOTES.length], depth: d }))

  return (
    <div ref={root} aria-hidden className={`relative mx-auto h-[124px] w-full max-w-[430px] ${className}`}>
      <AnimatePresence initial={false}>
        {shown.map(({ id, note, depth }) => (
          <motion.div
            key={id}
            className="absolute inset-x-0 top-0"
            style={{ zIndex: 3 - depth }}
            initial={{ opacity: 0, y: -28, scale: 1.02 }}
            animate={{ opacity: [1, 0.7, 0.4][depth], y: depth * 10, scale: 1 - depth * 0.05 }}
            exit={{ opacity: 0, y: 30, scale: 0.85 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 28 }}
          >
            <Banner n={note} time="teraz" hidden={depth > 0} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
