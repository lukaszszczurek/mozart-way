import * as React from 'react'
import { cn } from '@/lib/utils'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import MozartWayLogo from '@/components/education-page/MozartWayLogo'
import { BOOK_HREF, Button, EMAIL, Reveal, SectionHead, nb } from './primitives'

/*
  Pytania: wygląd wg 21st.dev „Accordion” (wensity, id 31351) w wersji z LANDING_HUB, na akordeonie
  Radix z tego repo (obsługa klawiatury). Odpowiedzi to obiekcje przed rozmową, nie technikalia.
*/
const QA: [string, string][] = [
  [
    'Jak wygląda szkolenie z AI?',
    'Zaczynamy od rozmowy o tym, czym na co dzień zajmuje się zespół. Potem warsztat na materiałach Twojej placówki, stacjonarnie albo online na żywo. Uczestnicy wychodzą z rzeczami gotowymi do użycia w pracy.',
  ],
  [
    'Ile to kosztuje?',
    'Zależy od zakresu szkolenia lub wdrożenia. Zakres i cenę dostajesz na piśmie po rozmowie, zanim cokolwiek zaczniemy. Sama rozmowa jest darmowa.',
  ],
  [
    'Czy muszę zmieniać program, w którym pracuję?',
    'Nie zakładam tego z góry. Na rozmowie sprawdzimy, z czego korzystasz, i powiem, co może zostać.',
  ],
  [
    'Co z danymi uczniów i rodziców?',
    'Dostęp mają tylko osoby, które wskażesz. Zasady zapisujemy w umowie powierzenia danych.',
  ],
  ['Ile to trwa?', 'Zależy od zakresu. Termin podaję po rozmowie, razem z wyceną.'],
  [
    'A jeśli po rozmowie się nie zdecyduję?',
    'Nic się nie dzieje. Rozmowa do niczego nie zobowiązuje.',
  ],
  ['Wolę najpierw napisać.', `Pisz: ${EMAIL}. Mail trafia prosto do mnie.`],
]

// Stała wysokość karty (decyzja właściciela 4.12.2026, wariant A): otwarte jedno pytanie naraz, a karta ma od razu
// miejsce na najdłuższą odpowiedź, więc otwieranie i zamykanie niczego na stronie nie przesuwa.
// Wysokość liczona z nagłówków pytań i niewidocznych kopii odpowiedzi (przy zmianie szerokości liczona od nowa).
const ANSWER = 'pb-6 text-[1.0625rem] leading-relaxed text-[var(--muted)]'

export function Faq() {
  const card = React.useRef<HTMLDivElement>(null)
  const probe = React.useRef<HTMLDivElement>(null)
  const [minH, setMinH] = React.useState<number>()

  React.useLayoutEffect(() => {
    const measure = () => {
      if (!card.current || !probe.current) return
      const heads = Array.from(card.current.querySelectorAll<HTMLElement>('[data-faq-item] > h3'))
      const items = heads.reduce((sum, h) => sum + h.offsetHeight, 0) + (heads.length - 1)
      const longest = Math.max(...Array.from(probe.current.children).map((c) => (c as HTMLElement).offsetHeight))
      setMinH(items + longest)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (card.current) ro.observe(card.current)
    return () => ro.disconnect()
  }, [])

  return (
    <section id="pytania" className="bg-[var(--cream)]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-32">
        <Reveal>
          <SectionHead align="left" pill="Pytania" title="Najczęstsze pytania" />
        </Reveal>
        <Reveal delay={0.08}>
          <div ref={card} className="relative rounded-[28px] bg-white px-6 sm:px-9">
            <Accordion type="single" collapsible defaultValue={QA[0][0]} style={{ minHeight: minH }}>
              {QA.map(([q, a]) => (
                <AccordionItem key={q} value={q} data-faq-item className="border-[var(--line)] last:border-b-0">
                  <AccordionTrigger className="gap-4 py-6 text-left text-[1.125rem] font-medium leading-snug [&>svg]:size-5 [&>svg]:text-[var(--violet)]">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className={ANSWER}>{nb(a)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            {/* Niewidoczne kopie odpowiedzi do zmierzenia najdłuższej. */}
            <div ref={probe} aria-hidden className="pointer-events-none invisible absolute inset-x-6 top-0 sm:inset-x-9">
              {QA.map(([q, a]) => (
                <div key={q} className={cn('text-sm', ANSWER)}>
                  {nb(a)}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/*
  Finał i stopka jak u viktora: wezwanie na jasnym gradiencie, pod nim stopka jako zaokrąglona karta
  z ogromną nazwą marki w tle. Stopka na bazie 21st.dev „Footer with Suite” (scrollxui, id 29773).
*/
const FOOTER_LINKS = [
  ['Demo', '#demo'],
  ['Dlaczego Mozart Way', '#dlaczego'],
  ['Jak zacząć', '#kroki'],
  ['Pytania', '#pytania'],
]

export function Closing({
  title = (
    <>
      Sprawdź, co AI zrobi <span className="grad-text">w&nbsp;Twojej placówce.</span>
    </>
  ),
  tagline = 'System do zarządzania placówką edukacyjną. Zbudowany przez szkołę.',
  links = FOOTER_LINKS,
}: {
  title?: React.ReactNode
  tagline?: string
  links?: string[][]
} = {}) {
  return (
    <div className="closing-bg">
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-24 text-center sm:px-8 lg:pb-24 lg:pt-36">
        <Reveal className="flex flex-col items-center">
          <h2 className="display max-w-3xl text-[2.5rem] leading-[1.06] sm:text-6xl lg:text-[4rem]">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ink)]/75">
            {nb('Umów darmową rozmowę. 40 minut na Google Meet.')}
          </p>
          <Button href={BOOK_HREF} arrow className="mt-9">
            Umów darmową rozmowę
          </Button>
          <p className="mt-4 text-sm text-[var(--ink)]/65">Bez zobowiązań.</p>
        </Reveal>
      </section>

      <footer className="px-3 pb-3 sm:px-6 sm:pb-6 lg:px-10">
        <div className="footer-card mx-auto max-w-[1360px] overflow-hidden rounded-[36px] text-white">
          <div className="grid gap-10 px-7 pt-12 sm:px-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-20 lg:pt-20">
            <div>
              <MozartWayLogo iconSize={28} variant="light" className="brightness-0 invert" />
              <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-white/80">
                {tagline}
              </p>
            </div>
            <div>
              <p className="display text-lg tracking-[-0.02em]">Strona</p>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-white/80">
                {links.map(([l, h]) => (
                  <li key={h}>
                    <a href={h} className="hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="display text-lg tracking-[-0.02em]">Kontakt</p>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-white/80">
                <li>Łukasz Szczurek</li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="break-all hover:text-white">
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href="tel:+48532533220" className="hover:text-white">
                    +48 532 533 220
                  </a>
                </li>
                <li>
                  <a href={BOOK_HREF} className="hover:text-white">
                    Umów rozmowę
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Dane firmy: nazwa, NIP i REGON, bez adresu (decyzje właściciela 5.12.2026). Źródło: vault/wiki/mozart-way.md. */}
          <div className="mx-7 mt-12 flex flex-col gap-1.5 border-t border-white/20 py-6 text-sm text-white/70 sm:mx-12 lg:mx-20 lg:flex-row lg:items-center lg:justify-between">
            <p>© {new Date().getFullYear()} Łukasz Szczurek Mozart Way</p>
            <p className="tabular-nums">NIP&nbsp;5342708101 · REGON&nbsp;544002590</p>
          </div>

          <p
            aria-hidden
            className="display pointer-events-none -mb-[0.06em] select-none whitespace-nowrap text-center text-[18.5vw] font-semibold leading-[0.95] tracking-[-0.05em] text-white/[0.09] lg:text-[15.5rem]"
          >
            mozart_way
          </p>
        </div>
      </footer>
    </div>
  )
}
