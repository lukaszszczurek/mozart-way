import * as React from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Bot, CalendarCheck, Check, ChevronLeft, ChevronRight, Inbox, Send, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BOOK_HREF, Button, EMAIL, Reveal, SectionHead, nb } from './primitives'

/*
  Karuzela usług pod hero (ustalenia z właścicielem 1.12.2026, sesja pytań):
  - strona tylko dla edukacji, różne usługi; kolejność: szkolenia, doradztwo, system;
  - prawdziwa karuzela (jedna karta naraz), ale zawsze startuje od szkoleń, ma podpisane przełączniki
    z nazwami wszystkich usług i zatrzymuje się po najechaniu, dotknięciu albo kliknięciu;
  - przyciski „umów się” tylko przy szkoleniach i doradztwie; system odsyła do demo (#system), bez własnego przycisku,
    żeby audytorka BUR widziała firmę szkoleniowo-doradczą, a system jako jedno z wdrożeń;
  - pierwsza rozmowa darmowa, audyt płatny (napisane wprost w karcie doradztwa);
  - o dofinansowaniu z BUR nie piszemy, dopóki nie ma wpisu do bazy.
*/
export const TRAINING_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent('Szkolenie z AI dla personelu')}`
const SEC = 8

type Slide = {
  id: string
  tab: string
  title: string
  lead: string
  points: string[]
  note?: string
  cta: { label: string; href: string; primary: boolean }
  panel: string
  /** Zdjęcie po prawej: prawdziwy stock z Unsplash (licencja Unsplash, autorzy w komentarzu przy SLIDES). */
  img?: string
  alt?: string
  /** Kadr zdjęcia (object-position), gdy ważna treść nie jest na środku. */
  pos?: string
}

const Tick = () => (
  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--violet)]">
    <Check className="size-3 text-white" strokeWidth={3.5} />
  </span>
)

// Grafiki (1.12.2026, wybory właściciela): szkolenia = zdjęcie Austin Distel (Unsplash); doradztwo = zdjęcie Vitaly Gariev
// (Unsplash), ekran na ścianie wyczyszczony w Higgsfield i nałożone prawdziwe logotypy (simple-icons; uwaga właściciela 2.12.2026:
// „bardziej logo oriented zamiast AI slop grafiki”); system = symbole modułów
// (MODULES) i pasek przepływu (FLOW); zrzut makiety był nieczytelny w małej skali (uwaga właściciela 2.12.2026). Właściciel odrzucił ikony i zdjęcia generowane w całości.
const SLIDES: Slide[] = [
  {
    id: 'szkolenia',
    tab: 'Szkolenia AI dla personelu',
    title: 'Szkolenia AI dla personelu',
    lead: 'Uczymy właścicieli, sekretariat i nauczycieli korzystać z AI w codziennej pracy, na materiałach Twojej placówki.',
    points: [
      'AI w pracy nauczyciela: materiały na lekcje, sprawdziany, informacja zwrotna dla ucznia',
      'AI w sekretariacie: odpowiedzi do rodziców, wiadomości, porządek w grafiku',
      'Bezpieczne AI: co wolno wkleić do ChatGPT, RODO i dane uczniów',
    ],
    note: 'Stacjonarnie u Ciebie albo online na żywo.',
    cta: { label: 'Zapytaj o szkolenie', href: TRAINING_HREF, primary: true },
    panel: 'panel-peach',
    img: '/v2/uslugi/szkolenia.webp',
    alt: 'Warsztat przy tablicy z karteczkami, uczestnicy z laptopami',
  },
  {
    id: 'doradztwo',
    tab: 'Doradztwo technologiczne',
    title: 'Doradztwo technologiczne i audyt AI',
    lead: 'Sprawdzamy, jak pracuje Twoja placówka: zapisy, komunikacja z rodzicami, grafik, płatności i narzędzia. Dostajesz na piśmie plan: co zautomatyzować najpierw, jakie narzędzia wybrać, ile to kosztuje i w jakiej kolejności to wdrożyć.',
    points: ['Przegląd procesów i narzędzi', 'Rekomendacja narzędzi AI i bezpieczeństwo danych (RODO)', 'Plan wdrożenia z harmonogramem i kosztami'],
    note: 'Audyt jest płatny. Zaczynamy od darmowej rozmowy, 40 minut na Google Meet.',
    cta: { label: 'Umów bezpłatną rozmowę', href: BOOK_HREF, primary: true },
    panel: 'panel-dusk',
    img: '/v2/uslugi/doradztwo.webp',
    pos: '68% center',
    alt: 'Doradca i właścicielka placówki przy laptopie, na ścianie ekran z technologiami: Claude API, Claude Code, MCP, n8n, ElevenLabs, Vertex AI, Python, PostgreSQL',
  },
  {
    id: 'system',
    tab: 'System AI dla placówek',
    title: 'System AI dla placówek edukacyjnych',
    lead: 'System, który przejmuje bieżące obowiązki placówki: zgłoszenia, grafik, płatności i wiadomości do rodziców. Działa na nim moja szkoła korepetycji Sigma Study.',
    points: ['CRM i zapisy uczniów', 'Kalendarz, płatności i przypomnienia', 'Czat z uczniami i rodzicami'],
    cta: { label: 'Zobacz system w akcji', href: '#system', primary: false },
    panel: 'panel-indigo',
  },
]

// Panel systemu (4.12.2026, prośba właściciela: „użyj tego flow animowanego… żeby wyglądało jak system, a nie n8n
// flow”): ekran automatyzacji w systemie. Kroki zapalają się po kolei, po linii jedzie punkt, każdy krok pokazuje
// wynik i godzinę. Pętla. Przy wyłączonym ruchu (reduced motion) wszystkie kroki od razu zrobione.
type Step = { icon: React.ElementType; title: string; result: string; time: string; color: string }
const RUN: Step[] = [
  { icon: Inbox, title: 'Nowe zgłoszenie z reklamy', result: 'Katarzyna W., matematyka, matura 2027', time: '10:42', color: '#2563eb' },
  { icon: Bot, title: 'Agent AI pisze do rodzica', result: 'Powitanie wysłane SMS-em i e-mailem', time: '10:42', color: '#7c3aed' },
  { icon: CalendarCheck, title: 'Rezerwacja terminu', result: 'Środa 14:00, Jan Kowalski', time: '10:47', color: '#059669' },
  { icon: Wallet, title: 'Płatność online', result: '150 zł opłacone', time: '10:52', color: '#d97706' },
  { icon: Send, title: 'Link i przypomnienie', result: 'Wysłane uczennicy i rodzicowi', time: '10:53', color: '#db2777' },
]
const STEP_MS = 1100

function SystemPanel() {
  const reduce = !!useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [n, setN] = React.useState(0)
  const done = reduce ? RUN.length : n

  React.useEffect(() => {
    if (reduce || !inView) return
    const t = window.setTimeout(() => setN((v) => (v >= RUN.length + 2 ? 0 : v + 1)), n === 0 ? 600 : STEP_MS)
    return () => window.clearTimeout(t)
  }, [n, inView, reduce])

  const ROW = 70
  const progress = Math.min(done, RUN.length - 1) / (RUN.length - 1)
  return (
    <div ref={ref} className="hidden min-h-[260px] flex-col justify-center rounded-[28px] bg-[linear-gradient(180deg,#f1edfd_0%,#e6dffb_100%)] p-5 shadow-[inset_0_0_0_1px_rgba(60,30,140,0.06)] sm:flex lg:p-7">
      <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_24px_50px_-26px_rgba(60,30,140,0.45),0_0_0_1px_rgba(60,30,140,0.06)]">
        <div className="flex items-center justify-between border-b border-[#efeaf9] px-4 py-3">
          <p className="min-w-0">
            <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#8a84a3]">Automatyzacje</span>
            <span className="block truncate text-[0.9375rem] font-semibold text-[#1c1440]">Nowe zgłoszenie → zapisany uczeń</span>
          </p>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#e4f6ea] px-2.5 py-1 text-[0.75rem] font-semibold text-[#0b7a3b]">
            <span className="relative flex size-2">
              {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-[#12a150] opacity-60" />}
              <span className="relative size-2 rounded-full bg-[#12a150]" />
            </span>
            Aktywna
          </span>
        </div>
        <ol className="relative px-4 py-3">
          {/* Linia przepływu i jadący po niej punkt. */}
          <span aria-hidden className="absolute left-[2.375rem] top-[2.4rem] w-[2px] rounded-full bg-[#ece7f8]" style={{ height: ROW * (RUN.length - 1) }} />
          <motion.span
            aria-hidden
            className="absolute left-[2.375rem] top-[2.4rem] w-[2px] origin-top rounded-full bg-[linear-gradient(180deg,#a78bfa,#7c3aed)]"
            style={{ height: ROW * (RUN.length - 1) }}
            initial={false}
            animate={{ scaleY: progress }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.2, 0, 0, 1] }}
          />
          {RUN.map((st, i) => {
            const state = i < done ? 'done' : i === done ? 'run' : 'wait'
            return (
              <li key={st.title} className="relative flex items-center gap-3" style={{ height: ROW }}>
                <motion.span
                  className="relative z-[1] flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-white shadow-[inset_0_0_0_1px_rgba(60,30,140,0.1)]"
                  animate={{ scale: state === 'run' ? 1.08 : 1, boxShadow: state === 'wait' ? 'inset 0 0 0 1px rgba(60,30,140,0.1)' : `inset 0 0 0 1.5px ${st.color}, 0 8px 18px -10px ${st.color}` }}
                  transition={{ duration: 0.3 }}
                >
                  <st.icon className="size-[22px] transition-opacity duration-300" style={{ color: st.color, opacity: state === 'wait' ? 0.35 : 1 }} strokeWidth={1.9} />
                </motion.span>
                <span className={cn('min-w-0 flex-1 transition-opacity duration-300', state === 'wait' && 'opacity-45')}>
                  <span className="block truncate text-[0.875rem] font-semibold text-[#1c1440]">{st.title}</span>
                  <span className="block truncate text-[0.8125rem] text-[#6b6880]">{state === 'done' ? st.result : state === 'run' ? 'W toku…' : 'Czeka'}</span>
                </span>
                <span className="flex w-14 shrink-0 justify-end">
                  {state === 'done' ? (
                    <motion.span key="d" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-1 text-[0.75rem] font-medium tabular-nums text-[#6b6880]">
                      {st.time}
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#12a150]">
                        <Check className="size-2.5 text-white" strokeWidth={3.5} />
                      </span>
                    </motion.span>
                  ) : state === 'run' ? (
                    <span className="size-4 animate-spin rounded-full border-2 border-[#ddd3fb] border-t-[#7c3aed]" />
                  ) : null}
                </span>
              </li>
            )
          })}
        </ol>
        <div className="flex items-center justify-between border-t border-[#efeaf9] bg-[#faf8fe] px-4 py-2.5 text-[0.75rem] text-[#6b6880]">
          <span>Bez udziału właściciela</span>
          <span className="font-semibold text-[#3b2a7a]">11 min od zgłoszenia do opłaconej lekcji</span>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const reduce = !!useReducedMotion()
  const root = React.useRef<HTMLDivElement>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.35 })
  const [i, setI] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const [auto, setAuto] = React.useState(true)
  const [hold, setHold] = React.useState(false)
  const playing = auto && !hold && inView && !reduce

  React.useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(() => {
      setDir(1)
      setI((v) => (v + 1) % SLIDES.length)
    }, SEC * 1000)
    return () => window.clearTimeout(t)
  }, [playing, i])

  const go = (n: number) => {
    setAuto(false)
    setDir(n > i || (i === SLIDES.length - 1 && n === 0) ? 1 : -1)
    setI((n + SLIDES.length) % SLIDES.length)
  }
  const s = SLIDES[i]

  // Na telefonie pasek zakładek przewija się w bok: aktywna zakładka sama wjeżdża na środek (bez ruszania strony).
  React.useEffect(() => {
    const el = bar.current
    const btn = el?.children[i] as HTMLElement | undefined
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [i, reduce])

  return (
    <section id="uslugi" className="bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHead
            pill="Usługi"
            title={
              <>
                Szkolenia, doradztwo <span className="grad-text">i&nbsp;system AI.</span>
              </>
            }
          />
        </Reveal>

        <div
          ref={root}
          className="mt-10 lg:mt-14"
          role="region"
          aria-roledescription="karuzela"
          aria-label="Usługi Mozart Way"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocusCapture={() => setHold(true)}
          onBlurCapture={() => setHold(false)}
          onTouchStart={() => setAuto(false)}
        >
          <div ref={bar} role="tablist" aria-label="Wybierz usługę" className="no-scrollbar mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full bg-[var(--cream)] p-1 [mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-24px),transparent)] sm:w-fit sm:[mask-image:none]">
            {SLIDES.map((t, k) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-controls="usluga-panel"
                onClick={() => go(k)}
                className={cn(
                  'relative h-11 shrink-0 overflow-hidden whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium transition-colors duration-200 sm:px-5',
                  k === i ? 'bg-white text-[var(--ink)] shadow-[0_0_8px_rgba(46,30,107,0.08),0_0_0_1px_rgba(11,15,26,0.06)]' : 'text-[var(--muted)] hover:text-[var(--ink)]',
                )}
              >
                <span className="mr-1.5 tabular-nums text-[var(--violet)]">{String(k + 1).padStart(2, '0')}</span>
                {t.tab}
                {k === i && playing && <span key={`${i}-p`} aria-hidden className="hero-tab-progress absolute inset-x-4 bottom-1 h-[2px] origin-left rounded-full bg-[var(--violet)]" style={{ animationDuration: `${SEC}s` }} />}
              </button>
            ))}
          </div>

          <div id="usluga-panel" role="tabpanel" aria-live={auto ? 'off' : 'polite'} className="relative mt-6 overflow-hidden rounded-[36px] bg-[var(--cream)]">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={s.id}
                custom={dir}
                initial={reduce ? false : { opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                className="grid min-h-[700px] gap-8 p-6 sm:min-h-0 sm:p-10 lg:min-h-[590px] lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:p-12"
              >
                <div className="flex flex-col">
                  <h3 className="display text-[1.875rem] leading-tight tracking-[-0.02em] sm:text-[2.375rem]">{s.title}</h3>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--muted)]">{nb(s.lead)}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[1.0625rem] leading-snug">
                        <Tick />
                        {nb(p)}
                      </li>
                    ))}
                  </ul>
                  {s.note && <p className="mt-5 text-[0.9375rem] text-[var(--muted)]">{nb(s.note)}</p>}
                  <div className="mt-auto pt-8">
                    {s.cta.primary ? (
                      <Button href={s.cta.href} arrow className="w-full sm:w-auto">
                        {s.cta.label}
                      </Button>
                    ) : (
                      <a href={s.cta.href} className="group inline-flex items-center gap-1.5 text-[1.0625rem] font-semibold text-[var(--violet-deep)]">
                        {s.cta.label}
                        <ArrowRight aria-hidden className="size-4 rotate-90 transition-transform duration-200 group-hover:translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>
                {s.id === 'system' ? (
                  <SystemPanel />
                ) : (
                  <div className={cn(s.panel, 'relative hidden min-h-[260px] overflow-hidden rounded-[28px] sm:block')}>
                    <img src={s.img} alt={s.alt ?? ''} loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: s.pos }} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(i - 1)} aria-label="Poprzednia usługa" className="flex size-11 items-center justify-center rounded-full bg-white ring-1 ring-inset ring-[var(--line)] transition-colors hover:bg-[var(--cream)]">
              <ChevronLeft className="size-5" />
            </button>
            <p className="min-w-[4rem] text-center text-sm tabular-nums text-[var(--muted)]" aria-hidden>
              {i + 1} / {SLIDES.length}
            </p>
            <button type="button" onClick={() => go(i + 1)} aria-label="Następna usługa" className="flex size-11 items-center justify-center rounded-full bg-white ring-1 ring-inset ring-[var(--line)] transition-colors hover:bg-[var(--cream)]">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
