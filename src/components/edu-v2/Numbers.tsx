import * as React from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Pill, nb } from './primitives'

/*
  Liczby pokazane jako animowane wykresy (prośba właściciela 25.11.2026: „więcej wykresów, jak dajesz dane liczbowe”).
  Ruch i układ przeniesione z jego zostawionych kart w bibliotece D:\BIZNES\MEDIA (ulubione.json):
    kallaway.t1.stat.cbars        porównane słupki rosnące od lewej, wartość przy słupku
    kallaway.t1.stat.waffle       siatka 10×10, komórki zapalają się po kolei
    kallaway.t1.stat.counterpill  liczba licząca od zera
  Karty są filmowe (HyperFrames + GSAP, 1920×1080), więc tu działa ten sam pomysł w React i framer-motion.

  Dane (decyzja właściciela 26.11.2026: badania o technologii w edukacji zamiast badania HBR o czasie odpowiedzi).
  Każda liczba sprawdzona w źródle 26.11.2026:
  - TALIS 2024, raport krajowy „Nauczycielki i nauczyciele o pracy w zawodzie” (ibe.edu.pl/files/BIBLIOTEKA/TALIS/talis-2024.pdf),
    nauczyciele klas 5–8, badanie 1–18 marca 2024. Doskonalenie w ostatnich 12 miesiącach, Polska / średnia TALIS 49:
    narzędzia i zasoby cyfrowe w nauczaniu 79 / 72, sztuczna inteligencja 46 / 41, organizacja i zarządzanie szkołą 19 / 33
    (tabele do wykresu 7.11.a i 7.11.d). Nadmiar obowiązków administracyjnych jako źródło stresu w dużym lub znacznym
    stopniu: 44% (rozdz. 5, wykres 5.23).
  - CBOS, komunikat z badań nr 107/2025 „Wydatki rodziców na edukację dzieci w roku szkolnym 2025/2026” (2–13.10.2025,
    próba 901 osób): 80% rodziców dzieci w wieku szkolnym finansuje płatne zajęcia dodatkowe, 34% korepetycje i kursy
    przygotowawcze, średnio 944 zł miesięcznie.
*/

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function useCountUp(to: number, start: boolean, duration = 1.6) {
  const reduce = useReducedMotion()
  const [v, setV] = React.useState(0)
  React.useEffect(() => {
    if (!start) return
    if (reduce) {
      setV(to)
      return
    }
    const controls = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(Math.round(x)) })
    return () => controls.stop()
  }, [start, to, duration, reduce])
  return v
}

function Glass({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[28px] border border-white/10 border-t-white/25 bg-white/[0.06] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:p-9 ${className}`}
    >
      {children}
    </div>
  )
}

/* cbars: z czego nauczyciele w Polsce szkolili się w ostatnim roku. Kreska na słupku to średnia z 49 krajów. */
const TRAINING = [
  { label: 'Narzędzia cyfrowe w nauczaniu', pl: 79, avg: 72, tone: 'peach' },
  { label: 'Sztuczna inteligencja w nauczaniu', pl: 46, avg: 41, tone: 'peach' },
  { label: 'Organizacja i zarządzanie szkołą', pl: 19, avg: 33, tone: 'violet' },
] as const

function TrainingBar({ row, on, i }: { row: (typeof TRAINING)[number]; on: boolean; i: number }) {
  const reduce = useReducedMotion()
  const value = useCountUp(row.pl, on, 1.4 + i * 0.3)
  const peach = row.tone === 'peach'
  return (
    <li>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[1.0625rem] font-medium text-white">{row.label}</p>
        <p className={`display text-4xl leading-none tabular-nums sm:text-5xl ${peach ? 'text-[#ffd3bb]' : 'text-[#c9b8ff]'}`}>
          {value}%
        </p>
      </div>
      <div className="relative mt-3 h-4 rounded-full bg-white/10">
        <motion.div
          className={`h-full rounded-full ${
            peach
              ? 'bg-gradient-to-r from-[#f5b8a6]/60 to-[#ffd3bb] shadow-[0_0_18px_2px_rgba(255,189,158,0.55)]'
              : 'bg-[#c9b8ff] shadow-[0_0_18px_2px_rgba(167,139,250,0.7)]'
          }`}
          initial={reduce ? false : { width: '0%' }}
          animate={{ width: on || reduce ? `${row.pl}%` : '0%' }}
          transition={{ duration: 1.5, delay: i * 0.25, ease: EASE }}
        />
        <span
          aria-hidden
          className="absolute -top-1 bottom-[-4px] w-0.5 rounded-full bg-white"
          style={{ left: `${row.avg}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-white/60">średnia z 49 krajów: {row.avg}%</p>
    </li>
  )
}

function Training({ on }: { on: boolean }) {
  return (
    <Glass>
      <p className="text-sm font-medium text-white/70">
        {nb('Nauczyciele w Polsce, którzy w ciągu roku szkolili się z danego tematu')}
      </p>
      <ul className="mt-8 flex flex-col gap-8">
        {TRAINING.map((row, i) => (
          <TrainingBar key={row.label} row={row} on={on} i={i} />
        ))}
      </ul>
      <p className="mt-7 text-sm leading-relaxed text-white/60">
        {nb('Z technologii szkoli się większość. Z zarządzania placówką co piąty nauczyciel.')}
      </p>
    </Glass>
  )
}

/* waffle: 100 nauczycieli jako siatka 10×10, 44 wskazuje nadmiar obowiązków administracyjnych. */
function Waffle({ on }: { on: boolean }) {
  const reduce = useReducedMotion()
  const share = useCountUp(44, on, 2)
  const cells = React.useMemo(() => Array.from({ length: 100 }, (_, i) => i < 44), [])

  return (
    <Glass className="flex flex-col">
      <p className="text-sm font-medium text-white/70">Na każdych 100 nauczycieli w Polsce</p>

      <div className="my-auto grid items-center gap-8 py-8 sm:grid-cols-[auto_1fr]">
        <div
          role="img"
          aria-label="Siatka 100 nauczycieli: 44 wskazuje nadmiar obowiązków administracyjnych jako źródło dużego stresu"
          className="mx-auto grid w-full max-w-[17rem] grid-cols-10 gap-1.5 sm:mx-0 sm:w-[15.5rem]"
        >
          {cells.map((lit, i) => (
            <motion.span
              key={i}
              className="aspect-square rounded-[5px]"
              initial={reduce ? false : { backgroundColor: 'rgba(255,255,255,0.06)', boxShadow: '0 0 0 rgba(0,0,0,0)' }}
              animate={
                on || reduce
                  ? {
                      backgroundColor: lit ? '#ffd3bb' : 'rgba(255,255,255,0.14)',
                      boxShadow: lit ? '0 0 10px rgba(255,189,158,0.55)' : '0 0 0 rgba(0,0,0,0)',
                    }
                  : undefined
              }
              transition={{ duration: 0.25, delay: i * 0.022 }}
            />
          ))}
        </div>

        <div>
          <p className="display text-7xl leading-none tabular-nums text-[#ffd3bb]">{share}%</p>
          <p className="mt-3 text-[1.0625rem] font-medium leading-snug text-white">
            {nb('wskazuje nadmiar obowiązków administracyjnych jako źródło dużego stresu')}
          </p>
        </div>
      </div>
    </Glass>
  )
}

/* counterpill: trzy liczby o rodzicach (CBOS). */
function Counter({ to, suffix, label, on, duration }: { to: number; suffix: string; label: string; on: boolean; duration: number }) {
  const v = useCountUp(to, on, duration)
  return (
    <li className="rounded-[24px] border border-white/10 border-t-white/25 bg-white/[0.06] px-6 py-7 text-center">
      <p className="display text-5xl leading-none tabular-nums text-white sm:text-6xl">
        {v}
        <span className="ml-1 text-3xl sm:text-4xl">{suffix}</span>
      </p>
      <p className="mx-auto mt-3 max-w-[16rem] text-[0.9375rem] leading-snug text-white/75">{nb(label)}</p>
    </li>
  )
}

export default function Numbers() {
  const ref = React.useRef<HTMLDivElement>(null)
  const on = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="bg-white px-3 pb-20 sm:px-6 lg:px-10 lg:pb-32">
      <div
        ref={ref}
        className="numbers-canvas mx-auto max-w-[1360px] overflow-hidden rounded-[40px] px-5 py-16 text-white sm:px-10 lg:px-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <Pill tone="onDark">Badania: TALIS 2024 i CBOS 2025</Pill>
          <h2 className="display text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
            Technologia w&nbsp;edukacji <span className="grad-text-light">w&nbsp;liczbach.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2">
          <Training on={on} />
          <Waffle on={on} />
        </div>

        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          <Counter to={80} suffix="%" label="rodziców dzieci w wieku szkolnym płaci za zajęcia dodatkowe" on={on} duration={1.8} />
          <Counter to={34} suffix="%" label="rodzin płaci za korepetycje i kursy przygotowawcze, najwięcej w historii badania" on={on} duration={1.6} />
          <Counter to={944} suffix="zł" label="miesięcznie rodzice planują średnio na te zajęcia" on={on} duration={2.2} />
        </ul>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-white/55">
          {nb(
            'Źródła: TALIS 2024, raport krajowy „Nauczycielki i nauczyciele o pracy w zawodzie”, nauczyciele klas 5–8, badanie z marca 2024 (ibe.edu.pl). CBOS, komunikat z badań nr 107/2025 „Wydatki rodziców na edukację dzieci w roku szkolnym 2025/2026”, październik 2025.',
          )}
        </p>
      </div>
    </section>
  )
}
