import * as React from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { ChevronDown, GraduationCap, MousePointerClick } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AiMark, type AiState, DemoCtx } from './demoKit'
import { SCENES } from './demoScenes'
import AgentCursors from './AgentCursors'

/*
  Okno w pierwszym ekranie w jasnym stylu okna z viktor.com (historia decyzji właściciela w demoScenes.tsx).
  Układ po uwagach z 27.11.2026 („to nie wygląda jak mój system”, „rozmowa w formie czatu z boku”):
  - od lg: menu ekranów systemu po lewej (od xl z nazwami, wcześniej same ikony), szeroki ekran systemu w środku,
    czat AI po prawej. AI wypisuje kroki w czacie, a ekran systemu zmienia się w tej samej chwili.
  - poniżej lg (telefon, tablet): pigułki ekranów, pod nimi pasek AI z bieżącym krokiem (dotknięcie rozwija czat),
    pod spodem ekran systemu. Nic nie jest skalowane, tekst zostaje czytelny.
  - Ekrany przełączają się same, dopóki ktoś nie kliknie. Po pierwszym kliknięciu nic nie zmienia się samo,
    ale rozpoczęta scena dogrywa się do końca.
*/
export default function DemoWindow() {
  const reduce = !!useReducedMotion()
  const root = React.useRef<HTMLDivElement>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const screen = React.useRef<HTMLDivElement>(null)
  const [slot, setSlot] = React.useState<HTMLDivElement | null>(null)
  const inView = useInView(root, { amount: 0.2 })
  const [cut, setCut] = React.useState({ i: 0, n: 0 })
  const [auto, setAuto] = React.useState(true)
  const autoRef = React.useRef(true)
  const advance = React.useRef(0)
  const played = React.useRef('')
  // Postęp sceny razem z jej kluczem: przy zmianie ekranu nowa scena nie mignie stanem poprzedniej.
  const [prog, setProg] = React.useState({ key: '', step: 0 })
  const [ai, setAi] = React.useState<AiState>({ text: '', busy: false })
  const [chatOpen, setChatOpen] = React.useState(false)

  const scene = SCENES[cut.i]
  const key = `${cut.i}-${cut.n}`
  const end = scene.at.length
  const step = reduce ? end : prog.key === key ? prog.step : 0

  React.useEffect(() => {
    if (reduce || !inView) return
    // Po kliknięciu użytkownika ta sama scena nie startuje ponownie przy powrocie na ekran: zostaje gotowa.
    if (!autoRef.current && played.current === key) {
      setProg({ key, step: end })
      return
    }
    played.current = key
    setProg({ key, step: 0 })
    const timers = scene.at.map((ms, k) => window.setTimeout(() => setProg({ key, step: k + 1 }), ms))
    if (autoRef.current) advance.current = window.setTimeout(() => setCut((c) => ({ i: (c.i + 1) % SCENES.length, n: c.n + 1 })), scene.sec * 1000)
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(advance.current)
    }
  }, [key, inView, reduce, scene, end])

  const touch = () => {
    if (!autoRef.current) return
    autoRef.current = false
    setAuto(false)
    window.clearTimeout(advance.current)
  }
  const pick = (i: number) => {
    touch()
    setChatOpen(false)
    setCut((c) => ({ i, n: c.n + 1 }))
  }
  const ctx = React.useMemo(() => ({ slot, setAi }), [slot])

  // Pasek pigułek przewija się w bok, więc aktywna pigułka sama wjeżdża na środek (bez ruszania strony).
  React.useEffect(() => {
    const el = bar.current
    const btn = el?.children[cut.i] as HTMLElement | undefined
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [cut.i, reduce])

  const progress = (i: number) => auto && inView && !reduce && i === cut.i

  return (
    <div ref={root} className="hero-window mx-auto w-full max-w-[1240px] rounded-[26px] p-2 sm:rounded-[34px] sm:p-2.5">
      <div className="demo flex h-[620px] overflow-hidden rounded-[19px] bg-white sm:rounded-[25px] lg:h-[616px]" role="group" aria-label="Klikalny podgląd systemu z przykładowymi danymi">
        <aside className="hidden w-[64px] shrink-0 flex-col border-r border-[var(--line)] bg-[#fcfaf8] lg:flex xl:w-[208px]">
          <p className="flex h-[56px] shrink-0 items-center gap-2.5 border-b border-[var(--line)] px-4 xl:px-5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[var(--ink)] text-white">
              <GraduationCap aria-hidden className="size-[18px]" strokeWidth={2} />
            </span>
            <span className="demo-num hidden truncate text-[18px] xl:block">Twoja szkoła</span>
          </p>
          <nav className="flex flex-1 flex-col gap-0.5 p-2" aria-label="Ekrany systemu">
            {SCENES.map((t, i) => {
              const on = i === cut.i
              return (
                <button key={t.id} type="button" aria-pressed={on} aria-label={t.label} title={t.label} onClick={() => pick(i)} className={cn('demo-row relative flex h-10 items-center justify-center gap-3 overflow-hidden rounded-[9px] text-left text-[14px] transition-colors duration-150 xl:justify-start xl:px-3', on ? 'demo-row-on font-semibold text-[var(--ink)]' : 'font-medium text-[#4b4857] hover:bg-[rgba(11,15,26,0.05)]')}>
                  <t.icon aria-hidden className={cn('size-[18px] shrink-0', on ? 'text-[var(--violet)]' : 'text-[var(--muted)]')} strokeWidth={2} />
                  <span className="hidden xl:block">{t.label}</span>
                  {progress(i) && <span key={cut.n} aria-hidden className="hero-tab-progress absolute inset-x-2 bottom-0 h-[2px] origin-left rounded-full bg-[var(--violet)]" style={{ animationDuration: `${t.sec}s` }} />}
                </button>
              )
            })}
          </nav>
          <p aria-hidden className={cn('m-3 hidden items-center gap-2 rounded-[10px] bg-[var(--cream)] px-3 py-2.5 text-[12px] font-medium leading-4 text-[var(--muted)] transition-opacity duration-300 xl:flex', auto ? 'opacity-100' : 'opacity-0')}>
            <MousePointerClick className="size-4 shrink-0 text-[var(--violet)]" strokeWidth={2} />
            Podgląd jest klikalny
          </p>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[56px] shrink-0 items-center border-b border-[var(--line)] px-2.5 lg:hidden">
            <div ref={bar} className="no-scrollbar flex w-full gap-0.5 overflow-x-auto rounded-full bg-[var(--cream)] p-1">
              {SCENES.map((t, i) => {
                const on = i === cut.i
                return (
                  <button key={t.id} type="button" aria-pressed={on} onClick={() => pick(i)} className={cn('demo-pill relative flex h-9 shrink-0 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors duration-200 sm:px-3.5 sm:text-[14px]', on ? 'bg-white text-[var(--ink)] shadow-[0_0_8px_rgba(46,30,107,0.08),0_0_0_1px_rgba(11,15,26,0.06)]' : 'text-[var(--muted)]')}>
                    <t.icon aria-hidden className={cn('size-4', on && 'text-[var(--violet)]')} strokeWidth={2} />
                    {t.label}
                    {progress(i) && <span key={cut.n} aria-hidden className="hero-tab-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--violet)]" style={{ animationDuration: `${t.sec}s` }} />}
                  </button>
                )
              })}
            </div>
          </div>

          <DemoCtx.Provider value={ctx}>
            <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]" onPointerDownCapture={touch} onKeyDownCapture={touch}>
              {/* Nagłówek czatu AI. Na telefonie to pasek z bieżącym krokiem, który rozwija czat. */}
              <button type="button" aria-expanded={chatOpen} onClick={() => setChatOpen((v) => !v)} className="demo-btn col-start-1 row-start-1 flex h-[52px] items-center gap-3 border-b border-[var(--line)] bg-[#fbf9fd] px-4 text-left lg:pointer-events-none lg:col-start-2 lg:h-[56px] lg:border-l" tabIndex={-1}>
                <AiMark busy={ai.busy} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold leading-[18px]">AI w Twoim systemie</span>
                  <span className={cn('block truncate text-[12px] leading-4 transition-colors duration-200 lg:hidden', ai.busy ? 'font-medium text-[var(--violet-deep)]' : 'text-[var(--muted)]')}>{ai.text}</span>
                  <span className={cn('hidden text-[12px] leading-4 transition-colors duration-200 lg:block', ai.busy ? 'font-medium text-[var(--violet-deep)]' : 'text-[var(--muted)]')}>{ai.busy ? 'Pracuje…' : 'Czeka na następne zdarzenie'}</span>
                </span>
                <ChevronDown aria-hidden className={cn('size-5 shrink-0 text-[var(--muted)] transition-transform duration-200 lg:hidden', chatOpen && 'rotate-180')} strokeWidth={2} />
              </button>

              <div className="demo-scroll col-start-1 row-start-2 min-h-0 overflow-y-auto lg:col-start-1 lg:row-span-2 lg:row-start-1">
                <div ref={screen} className="relative min-h-full">
                  <div key={cut.n} className="demo-thread">
                    <scene.View step={step} />
                  </div>
                  <AgentCursors host={screen} tick={`${key}-${step}`} />
                </div>
              </div>

              {/* Slot czatu: scena wstawia tu swoją rozmowę przez portal (Script w demoKit). */}
              <div ref={setSlot} className={cn('demo-scroll z-10 col-start-1 row-start-2 min-h-0 overflow-y-auto bg-white lg:col-start-2 lg:block lg:border-l lg:border-[var(--line)]', chatOpen ? 'block' : 'hidden')} />
            </div>
          </DemoCtx.Provider>
        </section>
      </div>
    </div>
  )
}
