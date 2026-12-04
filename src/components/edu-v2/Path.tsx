import { CalendarCheck, Check, FileCheck2, MessagesSquare, X } from 'lucide-react'
import { BOOK_HREF, Button, Reveal, SectionHead, nb } from './primitives'

/*
  Kroki (ikony zamiast zdjęć) na bazie 21st.dev „Vertical How It Works Timeline” (ln-dev7, id 26902) w wersji z LANDING_HUB,
  tu w poziomie jak u viktora („Plug-and-play”). Mówią dokładnie, co się stanie po kliknięciu
  (DESIGN-KNOW-HOW, zasada 8). Czas i miejsce rozmowy wzięte z kalendarza /book: 40 minut, Google Meet.
*/
/* Ikony zamiast zdjęć (decyzja właściciela 26.11.2026). */
const STEPS = [
  {
    icon: CalendarCheck,
    title: 'Umawiasz rozmowę',
    text: 'Wybierasz wolny termin w kalendarzu. Rozmowa trwa 40 minut i odbywa się na Google Meet.',
  },
  {
    icon: MessagesSquare,
    title: 'Robimy krótki audyt',
    text: 'Pytam, co dziś zabiera Tobie i zespołowi najwięcej czasu, i pokazuję, gdzie pomoże AI: szkolenie, automatyzacja albo system.',
  },
  {
    icon: FileCheck2,
    title: 'Dostajesz ofertę na piśmie',
    text: 'Zakres, cena i termin szkolenia lub wdrożenia. Decyzja należy do Ciebie.',
  },
]

export function Steps() {
  return (
    <section id="kroki" className="bg-[var(--cream)]">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHead
            pill="Jak zacząć"
            title={
              <>
                Od rozmowy <span className="grad-text">do wdrożenia.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12 lg:mt-16">
          <ol className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-[28px] bg-white p-7 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="panel-indigo flex size-[4.5rem] items-center justify-center rounded-[22px] shadow-[0_18px_30px_-16px_rgba(28,11,87,0.7)]">
                    <s.icon aria-hidden className="size-8 text-white" strokeWidth={1.75} />
                  </span>
                  <span className="display text-5xl leading-none tracking-[-0.05em]">
                    <span className="grad-text !pb-0">{i + 1}</span>
                  </span>
                </div>
                <h3 className="display mt-8 text-[1.625rem] leading-tight tracking-[-0.02em]">{nb(s.title)}</h3>
                <p className="mt-2.5 text-[1.0625rem] leading-relaxed text-[var(--muted)]">{nb(s.text)}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-3 lg:mt-14">
          <Button href={BOOK_HREF} arrow>
            Wybierz termin rozmowy
          </Button>
          <p className="text-sm text-[var(--muted)]">Rozmowa jest darmowa.</p>
        </div>
      </div>
    </section>
  )
}

/* Dla kogo tak, dla kogo nie (KATALOG huba: dlaczego/dla-kogo). Uczciwy filtr przed rozmową. */
const YES = [
  'Prowadzisz placówkę z regularnymi zajęciami i stałymi wpłatami.',
  'Bieżące obowiązki zabierają Ci czas, który wolisz dać uczniom i rozwojowi placówki.',
  'Chcesz, żeby placówka działała także wtedy, gdy masz wolne.',
]
const NO = [
  'Dopiero zaczynasz i masz kilka zgłoszeń w miesiącu.',
  'Szukasz gotowego programu do samodzielnej konfiguracji.',
]

export function Fit() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHead
            pill="Dla kogo"
            title={
              <>
                Dla kogo jest <span className="grad-text">ten system.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {/* Mocniejsza wersja (uwaga właściciela 26.11.2026: „bardziej bold”): pełny gradient i grubszy tekst. */}
          <div className="panel-indigo rounded-[32px] p-8 text-white shadow-[0_30px_60px_-30px_rgba(28,11,87,0.7)] sm:p-11">
            <h3 className="display text-[2rem] leading-tight tracking-[-0.02em]">Sprawdzi się, jeśli</h3>
            <ul className="mt-8 space-y-5">
              {YES.map((t) => (
                <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-3.5 text-[1.1875rem] font-medium leading-snug">
                  <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-white">
                    <Check aria-hidden className="size-3.5 text-[var(--violet-deep)]" strokeWidth={4} />
                  </span>
                  {nb(t)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] bg-[var(--cream)] p-8 ring-1 ring-inset ring-[var(--line)] sm:p-11">
            <h3 className="display text-[2rem] leading-tight tracking-[-0.02em]">Nie sprawdzi się, jeśli</h3>
            <ul className="mt-8 space-y-5">
              {NO.map((t) => (
                <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-3.5 text-[1.1875rem] font-medium leading-snug">
                  <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-[#6b6878]">
                    <X aria-hidden className="size-3.5 text-white" strokeWidth={4} />
                  </span>
                  {nb(t)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
