import * as React from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { BarChart3, BellRing, CalendarDays, CreditCard, Inbox, Megaphone, MousePointerClick, Sparkles, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { nb } from './primitives'
import SystemApp, { NEW_EV, SYS_INIT, SysToast, isMissing, type Sys } from './SystemApp'

/*
  Okno z systemem w pierwszym ekranie. Historia (decyzje właściciela 26.11.2026): najpierw klipy z filmu demo,
  potem „chciałbym żeby to było przeklikiwalne, we wszystko mogę kliknąć, jak w sauna.ai lub viktor.com”.
  Dlatego w oknie jest działający podgląd (SystemApp), a nie film.
  - Cztery skróty nad ekranem prowadzą do czterech ekranów i odgrywają krótki scenariusz z filmu
    (nowe zgłoszenie i powitanie, lekcja w grafiku, odhaczane wypłaty, wyniki).
  - Skróty przełączają się same, dopóki ktoś nie kliknie. Po pierwszym kliknięciu nic nie zmienia się samo.
  - Zdanie nad ekranem opisuje ekran, który akurat widać, także po przejściu zakładkami w środku.
  - Scena ma 1600×1000 px i jest skalowana do szerokości okna. Na telefonie zostaje większa (0,46) i przesuwa się palcem.
  - Zbliżenia (decyzja właściciela 27.11.2026: „system nie robi efektu wow w tej makiecie, czasem mniej znaczy więcej”):
    dopóki skróty przełączają się same, okno pokazuje duży wycinek ekranu z jedną rzeczą, tak jak kamera w filmie demo.
    Pierwsze kliknięcie działa normalnie na to, w co trafiło, a kamera odjeżdża do całego systemu. Tylko na komputerze.
  - Tego samego dnia: „może niech tylko te zakładki na górze będą” i „niech zobaczą coś, co ich serio zatka”.
    Po ekranach prowadzi więc tylko pasek skrótów, a system w środku nie ma własnych zakładek. Skróty i ich kolejność
    wynikają z tego, o co właściciele placówek pytali na rozmowach (vault, klienci i rozmowy): odpowiedź na zgłoszenie,
    kto zapłacił, przypomnienia, grafik, wypłaty prowadzących, wyniki. „Reklamy” i „AI” to prośby właściciela strony.
*/
type Patch = Partial<Sys> | ((s: Sys) => Partial<Sys>)
/** Wycinek sceny 1600×1000 pokazywany w oknie: lewy górny róg i szerokość. Wysokość wynika z proporcji okna. */
type Rect = [x: number, y: number, w: number]
/** `steps` odgrywają się zawsze, `autoSteps` tylko gdy skróty przełączają się same (nie przenoszą ekranu komuś, kto już klika). W `cams` trzeci element = cięcie zamiast przejazdu. */
type Shortcut = { id: string; label: string; icon: React.ElementType; sec: number; start: Partial<Sys>; steps: Array<[number, Patch]>; autoSteps?: Array<[number, Patch]>; cams: Array<[number, Rect, boolean?]> }

const SHORTCUTS: Shortcut[] = [
  {
    id: 'zgloszenia',
    label: 'Zgłoszenia',
    icon: Inbox,
    sec: 7,
    start: { role: 'admin', nav: 4, crmTab: 0, leadIn: false, drawer: null, tick: false, ring: null },
    steps: [
      [800, { leadIn: true }],
      [2100, { drawer: 'Katarzyna Wiśniewska' }],
      [3100, { tick: true, ring: 'welcome' }],
    ],
    cams: [
      [0, [60, 250, 980]],
      [2100, [780, 0, 820]],
    ],
  },
  {
    id: 'platnosci',
    label: 'Płatności',
    icon: CreditCard,
    sec: 8,
    start: { role: 'admin', nav: 0, stuView: 0, student: null, stuTab: 1, drawer: null, ring: null },
    steps: [],
    autoSteps: [[3200, { student: 0, stuTab: 1 }]],
    cams: [
      [0, [30, 150, 1100]],
      [3200, [30, 70, 1100], true],
    ],
  },
  {
    id: 'przypomnienia',
    label: 'Przypomnienia',
    icon: BellRing,
    sec: 7,
    start: { role: 'admin', nav: 6, trTab: 2, sentRange: 1, sentIn: 1, aiDlg: false, drawer: null, ring: null },
    steps: [900, 1700, 2500, 3300].map((ms, i): [number, Patch] => [ms, { sentIn: i + 2 }]),
    cams: [[0, [40, 195, 900]]],
  },
  {
    id: 'grafik',
    label: 'Grafik',
    icon: CalendarDays,
    sec: 7,
    start: { role: 'tutor', tnav: 0, evIn: false, ev: null, ring: null },
    steps: [
      [800, { evIn: true }],
      [2200, { ev: NEW_EV }],
      [2900, { ring: 'meet' }],
    ],
    cams: [
      [0, [120, 170, 1000]],
      [2200, [520, 0, 1080]],
    ],
  },
  {
    id: 'wyplaty',
    label: 'Wypłaty',
    icon: Wallet,
    sec: 7,
    start: { role: 'admin', nav: 1, tutTab: 1, paid: Array(7).fill(false), drawer: null, ring: null },
    steps: [0, 1, 2, 3, 4].map((i): [number, Patch] => [1500 + i * 220, (s) => ({ paid: s.paid.map((p, j) => (j <= i ? true : p)) })]),
    cams: [
      [0, [40, 215, 900]],
      [600, [700, 215, 900]],
    ],
  },
  {
    id: 'wyniki',
    label: 'Wyniki',
    icon: BarChart3,
    sec: 7,
    start: { role: 'admin', nav: 7, months: 3, drawer: null, ring: null },
    steps: [[1300, { ring: 'profit' }]],
    cams: [
      [0, [40, 120, 1040]],
      [1300, [540, 330, 1020]],
    ],
  },
  {
    id: 'reklamy',
    label: 'Reklamy',
    icon: Megaphone,
    sec: 12,
    start: { role: 'admin', nav: 8, mktTab: 2, metaView: 0, agentQ: null, agentStage: 'idle', adView: null, adStop: null, drawer: null, ring: null },
    steps: [],
    autoSteps: [[3200, { metaView: 3, agentQ: 0, agentStage: 'thinking', ring: null }]],
    cams: [
      [0, [30, 150, 1050]],
      [3200, [30, 150, 1000], true],
      [6600, [620, 150, 980]],
    ],
  },
  {
    // Rozmowa setera: transkrypcja kończy się sama (krok w Calls), potem zamówiona analiza.
    id: 'ai',
    label: 'AI',
    icon: Sparkles,
    sec: 10,
    start: { role: 'admin', nav: 3, setTab: 2, callStage: 'pending', analysis: 'none', callOpen: 'c1', review: false, drawer: null, student: null, ring: null },
    steps: [[4600, { analysis: 'pending' }]],
    cams: [
      [0, [40, 280, 1040]],
      [6600, [560, 280, 1040]],
    ],
  },
]

const GENERIC = 'Wybierz inną zakładkę, żeby zobaczyć kolejny ekran systemu.'
function caption(s: Sys) {
  if (s.role === 'tutor') return s.tnav === 0 ? 'Opłacona lekcja sama trafia do grafiku, z linkiem do spotkania.' : GENERIC
  switch (s.nav) {
    case 0:
      return s.student === null ? 'Od razu widzisz, kto zapłacił, a kto zalega.' : 'Wpłaty, lekcje i notatki ucznia są w jednej karcie.'
    case 1:
      return s.tutTab === 1 ? 'Wypłaty prowadzących liczą się same.' : s.tutTab === 2 ? 'Ustalasz, kto pierwszy dostaje nowego ucznia.' : GENERIC
    case 2:
      return ['Lekcje całej placówki widzisz dzień po dniu.', 'System sam wyłapuje lekcje, które się nie odbyły.', 'Każda lekcja ma status potwierdzony przez spotkanie online.'][s.lekTab]
    case 3:
      return s.setTab === 2 ? 'Po rozmowie AI samo pisze podsumowanie, zadania i ocenę rozmowy.' : s.setTab === 0 ? 'Osoby od sprzedaży, ich stawki i wyniki są w jednym miejscu.' : GENERIC
    case 4:
      return s.crmTab === 0
        ? 'Powitanie do nowego zgłoszenia wychodzi samo.'
        : s.crmTab === 1
          ? 'Po lekcji próbnej AI przygotowuje zapis lekcji i raport dla rodzica.'
          : s.crmTab === 4
            ? 'Zadania i przypomnienia masz przy każdym uczniu.'
            : GENERIC
    case 5:
      return 'Kursy grupowe prowadzisz w tym samym systemie.'
    case 6:
      return ['Treść wiadomości ustawiasz raz, a system wysyła ją sam.', 'AI pisze wiadomości, a Ty je tylko akceptujesz.', 'Przypomnienia o lekcjach i płatnościach wychodzą same.', GENERIC][s.trTab]
    case 7:
      return 'Zapisy, lekcje i przychód widzisz na jednym ekranie.'
    default:
      return s.mktTab === 2
        ? s.metaView === 3
          ? 'AI mówi, którą reklamę wyłączyć, a gdzie zwiększyć budżet.'
          : s.metaView === 1
            ? 'Widzisz każdą reklamę obok jej wyniku i możesz ją od razu zatrzymać.'
            : s.metaView === 2
              ? 'Porównujesz reklamy według wskaźnika, który Cię interesuje.'
              : 'Wiesz, ile kosztuje lekcja próbna i zapisany uczeń.'
        : s.mktTab === 0
          ? 'Widzisz, które kampanie dają zapisanych uczniów.'
          : GENERIC
  }
}
const NAV_CUT: Record<number, string> = { 4: 'zgloszenia', 0: 'platnosci', 6: 'przypomnienia', 1: 'wyplaty', 7: 'wyniki', 8: 'reklamy', 3: 'ai' }
const shortcutOf = (s: Sys) => SHORTCUTS.findIndex((c) => c.id === (s.role === 'tutor' ? 'grafik' : NAV_CUT[s.nav]))

export default function SystemWindow() {
  const reduce = !!useReducedMotion()
  const root = React.useRef<HTMLDivElement>(null)
  const view = React.useRef<HTMLDivElement>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.25 })
  const [s, setS] = React.useState<Sys>(SYS_INIT)
  const set = React.useCallback((p: Patch) => setS((prev) => ({ ...prev, ...(typeof p === 'function' ? p(prev) : p) })), [])
  const [cut, setCut] = React.useState({ i: 0, n: 0 })
  const [auto, setAuto] = React.useState(true)
  const autoRef = React.useRef(true)
  const timers = React.useRef<number[]>([])
  const played = React.useRef('')
  const [w, setW] = React.useState(0)
  // Kadr kamery. `jump` = cięcie bez przejazdu (zmiana sceny), inaczej kamera płynnie przesuwa się do nowego kadru.
  const [cam, setCam] = React.useState<{ r: Rect; jump: boolean } | null>(null)

  React.useLayoutEffect(() => {
    const el = view.current
    if (!el) return
    const measure = () => setW(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const mobile = w > 0 && w < 560
  const scale = w ? (mobile ? 0.46 : w / 1600) : 0.7

  const stop = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  React.useEffect(() => {
    const sc = SHORTCUTS[cut.i]
    const key = `${cut.i}-${cut.n}`
    if (reduce) {
      // Bez animacji: od razu stan końcowy scenariusza.
      setS((prev) => {
        let next = { ...prev, ...sc.start, run: prev.run + 1 }
        for (const [, p] of [...sc.steps, ...(sc.autoSteps ?? [])]) next = { ...next, ...(typeof p === 'function' ? p(next) : p) }
        return next
      })
      return
    }
    if (!inView) return
    // Po kliknięciu użytkownika ten sam scenariusz nie startuje ponownie przy powrocie na ekran.
    if (!autoRef.current && played.current === key) return
    played.current = key
    setS((prev) => ({ ...prev, ...sc.start, run: prev.run + 1 }))
    for (const [ms, p] of sc.steps) timers.current.push(window.setTimeout(() => set(p), ms))
    if (autoRef.current) {
      for (const [ms, p] of sc.autoSteps ?? []) timers.current.push(window.setTimeout(() => set(p), ms))
      for (const [ms, r, cut] of sc.cams) {
        if (ms === 0) setCam({ r, jump: true })
        else timers.current.push(window.setTimeout(() => setCam({ r, jump: !!cut }), ms))
      }
    }
    if (autoRef.current) timers.current.push(window.setTimeout(() => setCut((c) => ({ i: (c.i + 1) % SHORTCUTS.length, n: c.n + 1 })), sc.sec * 1000))
    return stop
  }, [cut, inView, reduce, set])

  const touch = () => {
    if (!autoRef.current) return
    autoRef.current = false
    setAuto(false)
    stop()
  }

  React.useEffect(() => {
    if (!s.toast) return
    const t = window.setTimeout(() => set({ toast: null }), 2600)
    return () => window.clearTimeout(t)
  }, [s.toast, set])

  // Na telefonie scena jest szersza niż ekran, więc widok sam przesuwa się tam, gdzie coś się dzieje:
  // w prawo do szuflady albo do części ekranu ze scenariusza, na środek do planszy „nie ma w podglądzie”.
  const drawerOpen =
    (s.role === 'admin' && s.nav === 4 && s.crmTab === 0 && !!s.drawer) || (s.role === 'tutor' && s.tnav === 0 && s.ev !== null) || s.lek !== null || !!s.trial || s.kurs !== null
  const rightSide = drawerOpen || (auto && s.role === 'admin' && (s.nav === 1 || s.nav === 7))
  const side = rightSide ? 'right' : isMissing(s) || s.review || s.aiDlg || s.adView !== null || s.adStop !== null ? 'center' : 'left'
  React.useEffect(() => {
    const el = view.current
    if (!el || !mobile) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollTo({ left: side === 'right' ? max : side === 'center' ? max / 2 : 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [mobile, side, s.role, s.nav, s.tnav, s.crmTab, s.tutTab, s.stuTab, s.setTab, s.mktTab, s.metaView, s.trTab, s.lekTab, s.stuView, reduce])

  const activeCut = shortcutOf(s)
  // Na wąskim ekranie pasek skrótów przewija się w bok, więc aktywny skrót sam wjeżdża na środek (bez ruszania strony).
  React.useEffect(() => {
    const el = bar.current
    const btn = el?.children[activeCut] as HTMLElement | undefined
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [activeCut, reduce, w])
  const zoomed = cam !== null && !mobile && !reduce
  const z = zoomed ? 1600 / cam.r[2] : 1

  return (
    <div ref={root} className="hero-window mx-auto w-full max-w-[1240px] rounded-[26px] p-2 sm:rounded-[34px] sm:p-2.5">
      <div className="overflow-hidden rounded-[19px] bg-white sm:rounded-[25px]">
        <div className="px-3 pb-3 pt-3 sm:px-5 sm:pb-4 sm:pt-4">
          <div ref={bar} className="no-scrollbar flex gap-0.5 overflow-x-auto rounded-full bg-[var(--cream)] p-1 sm:gap-1 lg:justify-between">
            {SHORTCUTS.map((t, i) => {
              const on = i === activeCut
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    touch()
                    setCam(null)
                    setCut((c) => ({ i, n: c.n + 1 }))
                  }}
                  className={cn(
                    'relative flex h-9 shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-3 text-[0.8125rem] font-medium transition-colors duration-200 sm:h-10 sm:px-4 sm:text-[0.9375rem]',
                    on
                      ? 'bg-white text-[var(--ink)] shadow-[0_1px_2px_rgba(11,15,26,0.08),0_0_0_1px_rgba(11,15,26,0.06)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]',
                  )}
                >
                  <t.icon aria-hidden className={cn('hidden size-4 sm:block', on ? 'text-[var(--violet)]' : '')} strokeWidth={2} />
                  {t.label}
                  {on && auto && inView && !reduce && i === cut.i && (
                    <span
                      key={cut.n}
                      aria-hidden
                      className="hero-tab-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--violet)]"
                      style={{ animationDuration: `${t.sec}s` }}
                    />
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-3 flex min-h-[2.75rem] items-center gap-2.5 px-1 text-left text-[0.9375rem] font-medium leading-snug sm:min-h-0 sm:text-[1.125rem] lg:mt-4 lg:justify-center lg:text-center lg:text-[1.25rem]">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-[var(--violet)]" />
            {nb(caption(s))}
          </p>
        </div>

        <div className="relative">
          <div
            ref={view}
            role="group"
            aria-label="Klikalny podgląd systemu z przykładowymi danymi"
            onPointerDownCapture={touch}
            onKeyDownCapture={touch}
            onClick={() => setCam(null)}
            onKeyUp={() => setCam(null)}
            className={cn('no-scrollbar relative overflow-y-hidden bg-[#16191F]', mobile ? 'overflow-x-auto' : 'overflow-x-hidden')}
            style={w ? { height: 1000 * scale } : { aspectRatio: '16 / 10' }}
          >
            <div
              style={{
                position: 'relative',
                width: 1600 * scale,
                height: 1000 * scale,
                transformOrigin: '0 0',
                transform: zoomed ? `translate(${-cam.r[0] * scale * z}px, ${-cam.r[1] * scale * z}px) scale(${z})` : 'none',
                transition: reduce || (zoomed && cam.jump) ? 'none' : 'transform 1000ms cubic-bezier(0.65, 0, 0.35, 1)',
              }}
            >
              <SystemApp s={s} set={set} scale={scale} still={reduce} />
            </div>
          </div>
          <SysToast text={s.toast} k={Math.max(scale, 0.8)} />
          <p
            aria-hidden
            className={cn(
              'pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[0.8125rem] font-medium text-[var(--ink)] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-opacity duration-300 sm:bottom-5 sm:left-5 sm:text-sm',
              auto ? 'opacity-100' : 'opacity-0',
            )}
          >
            <MousePointerClick className="size-4 text-[var(--violet)]" strokeWidth={2} />
            {mobile ? 'Podgląd jest klikalny. Przesuń palcem.' : zoomed ? 'Kliknij, żeby zobaczyć cały system' : 'Podgląd jest klikalny'}
          </p>
        </div>
      </div>
    </div>
  )
}
