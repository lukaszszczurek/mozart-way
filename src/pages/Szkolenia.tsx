import { useEffect } from 'react'
import { BadgeCheck, CalendarClock, ClipboardCheck, FileText, Laptop, MessageSquareText, ShieldCheck, Users } from 'lucide-react'
import '../components/edu-v2/edu-v2.css'
import Nav from '../components/edu-v2/Nav'
import { Closing } from '../components/edu-v2/Closing'
import { TRAINING_HREF } from '../components/edu-v2/Services'
import { BOOK_HREF, Button, EMAIL, Pill, Reveal, SectionHead, nb } from '../components/edu-v2/primitives'

/*
  /szkolenia: strona szkoleń i doradztwa, adres podany w profilu dostawcy w Bazie Usług Rozwojowych (9.12.2026).
  Wchodzą tu klienci, operatorzy i audytorzy PARP, wszyscy widzą to samo. Styl i komponenty jak na stronie głównej.
  Zasady treści: tylko fakty z dokumentów firmy (plan przebiegu szkoleń v2.0, dokumentacja ICVC-SURE, certyfikat
  S-2612-09), bez liczb o klientach i opinii; o dofinansowaniu z BUR nie piszemy, dopóki nie ma wpisu do bazy.
*/

const LINKS = [
  { label: 'Szkolenia', href: '#szkolenia' },
  { label: 'Doradztwo', href: '#doradztwo' },
  { label: 'Przebieg', href: '#przebieg' },
  { label: 'Prowadzący', href: '#prowadzacy' },
  { label: 'Jakość', href: '#jakosc' },
]

type Course = {
  tag: string
  title: string
  who: string
  time: string
  points: string[]
  panel: string
}

// Zakresy i czasy z planu przebiegu szkoleń v2.0 (vault/dofinansowania/BUR/karta-uslugi), moduły dla placówek ze strony głównej.
const COURSES: Course[] = [
  {
    tag: 'Dla pracowników',
    title: 'AI w pracy biurowej',
    who: 'Dla osób, które na co dzień pracują z dokumentami, pocztą i arkuszami.',
    time: '2 dni po 8 godzin',
    points: [
      'Jak działają modele AI i gdzie się mylą',
      'Polecenia, które dają powtarzalny wynik',
      'Dokumenty, e-maile i arkusze z pomocą AI',
      'Bezpieczeństwo danych i RODO przy pracy z AI',
      'Asystenci i agenci AI do własnych zadań',
    ],
    panel: 'panel-peach',
  },
  {
    tag: 'Dla właścicieli i kadry',
    title: 'Automatyzacja procesów z AI',
    who: 'Dla właścicieli i osób, które decydują, jak pracuje firma.',
    time: '1 dzień, 8 godzin',
    points: [
      'Które procesy zautomatyzować najpierw i czy to się opłaca',
      'Jak powstaje automatyzacja: konektory, API, webhooki',
      'Gotowe receptury automatyzacji do wdrożenia',
      'Agenci AI w firmie',
      'Ryzyka i odpowiedzialność po stronie właściciela',
    ],
    panel: 'panel-dusk',
  },
  {
    tag: 'Dla placówek edukacyjnych',
    title: 'AI w placówce edukacyjnej',
    who: 'Dla nauczycieli, sekretariatu i dyrekcji szkół, przedszkoli i szkół językowych.',
    time: 'Czas i zakres po rozmowie',
    points: [
      'AI w pracy nauczyciela: materiały, sprawdziany, informacja zwrotna',
      'AI w sekretariacie: wiadomości do rodziców, grafik',
      'Bezpieczne AI: co wolno wkleić do czatu, dane uczniów',
    ],
    panel: 'panel-indigo',
  },
]

const FLOW = [
  {
    icon: MessageSquareText,
    title: 'Rozmowa o potrzebach',
    text: 'Pytam, czym zajmuje się zespół i co chcecie usprawnić. Ustalenia zapisuję w planie usługi.',
  },
  {
    icon: FileText,
    title: 'Oferta na piśmie',
    text: 'Zakres, program, termin, forma i cena. Wszystkie koszty są w ofercie, bez dopłat.',
  },
  {
    icon: Users,
    title: 'Warsztat na Waszych zadaniach',
    text: 'Krótkie wprowadzenia i dużo ćwiczeń na materiałach z Waszej pracy. Uczestnicy wychodzą z gotowymi szablonami.',
  },
  {
    icon: ClipboardCheck,
    title: 'Test, zaświadczenie, ankieta',
    text: 'Na koniec krótki test sprawdzający efekty, zaświadczenie o ukończeniu i ankieta oceny szkolenia.',
  },
]

const FACTS = [
  { icon: CalendarClock, title: 'Dzień szkolenia', text: 'Do 8 godzin, z przerwami. Harmonogram dostajesz przed startem.' },
  { icon: Users, title: 'Grupa', text: 'Małe grupy, tak żeby każdy mógł ćwiczyć na swoim komputerze.' },
  { icon: Laptop, title: 'Online na żywo', text: 'Komputer z kamerą i mikrofonem, stabilne łącze, przeglądarka. Każdy uczestnik łączy się z własnego konta.' },
  { icon: FileText, title: 'Materiały', text: 'Skrypt, ściągi i biblioteka szablonów poleceń zostają u uczestników po szkoleniu.' },
]

function Tick() {
  return <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-[var(--violet)]" strokeWidth={2} />
}

export default function Szkolenia() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Szkolenia i doradztwo z AI | mozart_way'
    return () => {
      document.title = prevTitle
    }
  }, [])

  return (
    <div className="mwv2">
      <Nav links={LINKS} />
      <main>
        {/* Pierwszy ekran: tytuł, jedno zdanie, dwa przyciski, po prawej zdjęcie warsztatu (to samo co w karuzeli na głównej). */}
        <section id="top" className="top-hero-bg">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 pb-16 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-24 lg:pt-36">
            <div className="text-center lg:text-left">
              <Pill className="mx-auto lg:mx-0">Szkolenia i doradztwo</Pill>
              <h1 className="display mt-6 text-[2.5rem] leading-[1.06] sm:text-[3.5rem] lg:text-[4rem] lg:leading-[1.05]">
                Szkolenia z AI, <span className="grad-text">które zostają w&nbsp;pracy.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] lg:mx-0">
                {nb('Uczę zespoły firm i placówek edukacyjnych praktycznej pracy z AI i automatyzacji, na zadaniach z ich codziennej pracy. Stacjonarnie u Ciebie albo online na żywo.')}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button href={TRAINING_HREF} arrow className="w-full sm:w-auto">
                  Zapytaj o szkolenie
                </Button>
                <Button href={BOOK_HREF} variant="outline" className="w-full sm:w-auto">
                  Umów bezpłatną rozmowę
                </Button>
              </div>
            </div>
            <div className="panel-peach relative mx-auto hidden aspect-[4/3] w-full max-w-[580px] overflow-hidden rounded-[36px] sm:block">
              <img
                src="/v2/uslugi/szkolenia.webp"
                alt="Warsztat przy tablicy z karteczkami, uczestnicy z laptopami"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Szkolenia: trzy karty, zakres i czas z planu przebiegu. */}
        <section id="szkolenia" className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
            <Reveal>
              <SectionHead
                pill="Szkolenia"
                title={
                  <>
                    Trzy programy, <span className="grad-text">dopasowane do zespołu.</span>
                  </>
                }
                lead="Każdy program dopasowuję do branży i zadań uczestników. Możesz też zamówić szkolenie z innego zakresu: ustalimy program na rozmowie."
              />
            </Reveal>
            <Reveal delay={0.08} className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
              {COURSES.map((c) => (
                <article key={c.title} className="flex flex-col overflow-hidden rounded-[28px] bg-[var(--cream)]">
                  {/* Na jasnym panelu (peach) ciemny tekst, na fioletowych biały. */}
                  <div
                    className={`${c.panel} flex flex-col px-7 pb-7 pt-8 sm:px-8 lg:min-h-[12.5rem] ${c.panel === 'panel-peach' ? 'text-[var(--ink)]' : 'text-white'}`}
                  >
                    <p className="text-[0.8125rem] font-medium opacity-80">{c.tag}</p>
                    <h3 className="display mb-4 mt-2 text-[1.75rem] leading-tight tracking-[-0.02em]">{c.title}</h3>
                    <p className={`mt-auto inline-flex w-fit rounded-full px-3 py-1 pt-1 text-[0.8125rem] font-medium ${c.panel === 'panel-peach' ? 'bg-white/60' : 'bg-white/20'}`}>
                      {c.time}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col px-7 pb-8 pt-6 sm:px-8">
                    <p className="text-[1rem] leading-relaxed text-[var(--muted)]">{nb(c.who)}</p>
                    <ul className="mt-5 space-y-3">
                      {c.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[1rem] leading-snug">
                          <Tick />
                          {nb(p)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </Reveal>
            <div className="mt-12 flex justify-center lg:mt-14">
              <Button href={TRAINING_HREF} arrow>
                Zapytaj o szkolenie
              </Button>
            </div>
          </div>
        </section>

        {/* Doradztwo: tekst ze strony głównej (karta doradztwa), zdjęcie to samo. */}
        <section id="doradztwo" className="bg-[var(--cream)]">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:py-32">
            <Reveal>
              <SectionHead
                align="left"
                pill="Doradztwo"
                title={
                  <>
                    Doradztwo i audyt AI: <span className="grad-text">plan na piśmie.</span>
                  </>
                }
                lead="Sprawdzam, jak pracuje Twoja firma lub placówka: procesy, komunikacja z klientami, dokumenty i narzędzia. Dostajesz raport z rekomendacjami: co zautomatyzować najpierw, jakie narzędzia wybrać, ile to kosztuje i w jakiej kolejności to wdrożyć."
              />
              <ul className="mt-8 space-y-3">
                {['Przegląd procesów i narzędzi', 'Rekomendacja narzędzi AI i bezpieczeństwo danych (RODO)', 'Plan wdrożenia z harmonogramem i kosztami'].map((p) => (
                  <li key={p} className="flex gap-3 text-[1.0625rem] leading-snug">
                    <Tick />
                    {nb(p)}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.9375rem] text-[var(--muted)]">{nb('Audyt jest płatny. Zaczynamy od bezpłatnej rozmowy, 40 minut na Google Meet.')}</p>
              <Button href={BOOK_HREF} arrow className="mt-8">
                Umów bezpłatną rozmowę
              </Button>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="panel-dusk relative aspect-[4/3] w-full overflow-hidden rounded-[36px]">
                <img
                  src="/v2/uslugi/doradztwo.webp"
                  alt="Doradca i właścicielka firmy przy laptopie, na ścianie ekran z technologiami AI"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                  style={{ objectPosition: '68% center' }}
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Przebieg: od rozmowy do zaświadczenia (procedura ofertowania i plan przebiegu), plus organizacja zajęć. */}
        <section id="przebieg" className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
            <Reveal>
              <SectionHead
                pill="Przebieg"
                title={
                  <>
                    Od rozmowy <span className="grad-text">do zaświadczenia.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.08} className="mt-12 lg:mt-16">
              <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {FLOW.map((s, i) => (
                  <li key={s.title} className="flex flex-col rounded-[28px] bg-[var(--cream)] p-7">
                    <div className="flex items-start justify-between">
                      <span className="panel-indigo flex size-14 items-center justify-center rounded-[18px] shadow-[0_18px_30px_-16px_rgba(28,11,87,0.7)]">
                        <s.icon aria-hidden className="size-6 text-white" strokeWidth={1.75} />
                      </span>
                      <span className="display text-4xl leading-none tracking-[-0.05em]">
                        <span className="grad-text !pb-0">{i + 1}</span>
                      </span>
                    </div>
                    <h3 className="display mt-7 text-[1.375rem] leading-tight tracking-[-0.02em]">{nb(s.title)}</h3>
                    <p className="mt-2.5 text-[1rem] leading-relaxed text-[var(--muted)]">{nb(s.text)}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.12} className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FACTS.map((f) => (
                <div key={f.title} className="rounded-[24px] p-7 ring-1 ring-inset ring-[var(--line)]">
                  <f.icon aria-hidden className="size-6 text-[var(--violet)]" strokeWidth={1.9} />
                  <p className="mt-4 text-[1.0625rem] font-semibold">{f.title}</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[var(--muted)]">{nb(f.text)}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Prowadzący: bez zdjęcia (decyzja właściciela 26.11.2026), te same słowa co na stronie głównej. */}
        <section id="prowadzacy" className="bg-white">
          <div className="band-indigo mx-3 rounded-[40px] px-6 py-20 text-white sm:mx-6 sm:px-12 lg:mx-10 lg:px-20 lg:py-28">
            <Reveal className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <Pill tone="onDark">Prowadzący</Pill>
                <h2 className="display mt-5 text-[2.25rem] leading-[1.08] sm:text-5xl">Łukasz Szczurek</h2>
                <p className="mt-3 text-lg text-white/85">trener AI, prowadzi Mozart Way i szkołę Sigma Study</p>
              </div>
              <div className="space-y-5 text-[1.0625rem] leading-relaxed text-white/90">
                <p>{nb('Projektuję i wdrażam systemy AI i automatyzacje dla firm i placówek edukacyjnych. Na moim systemie działa Sigma Study, szkoła korepetycji z matematyki, którą prowadzę.')}</p>
                <p>{nb('Prowadzę warsztaty z AI i automatyzacji dla zespołów klientów. Uczę na przykładach z wdrożeń, które sam buduję, a nie na oderwanych od praktyki demonstracjach.')}</p>
                <Button href={BOOK_HREF} variant="white" className="mt-3">
                  Umów bezpłatną rozmowę
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Jakość: certyfikat z numerem do sprawdzenia, ankiety, uwagi, dostępność, dane osobowe. */}
        <section id="jakosc" className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
            <Reveal>
              <SectionHead
                pill="Jakość"
                title={
                  <>
                    Jakość, <span className="grad-text">którą można sprawdzić.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.08} className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.1fr_1fr]">
              <div className="panel-indigo flex flex-col rounded-[32px] p-8 text-white sm:p-11">
                <ShieldCheck aria-hidden className="size-10" strokeWidth={1.6} />
                <h3 className="display mt-6 text-[2rem] leading-tight tracking-[-0.02em]">Certyfikat ICVC-SURE</h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/90">
                  {nb('Norma zarządzania jakością w zakresie świadczenia usług rozwojowych. Zakres: szkolenia i doradztwo.')}
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-4 text-[0.9375rem]">
                  <div>
                    <dt className="text-white/70">Numer</dt>
                    <dd className="mt-1 font-semibold tabular-nums">S-2612-09</dd>
                  </div>
                  <div>
                    <dt className="text-white/70">Ważny do</dt>
                    <dd className="mt-1 font-semibold tabular-nums">08.12.2031</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-white/70">Wystawca</dt>
                    <dd className="mt-1 font-semibold">ICVC Certyfikacja Sp. z o.o.</dd>
                  </div>
                </dl>
                <a
                  href="https://icvc.eu/standard-sure/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--violet-soft)]"
                >
                  Sprawdź ważność certyfikatu
                </a>
              </div>
              <ul className="grid gap-5">
                {[
                  ['Ocena po każdej usłudze', 'Każdy uczestnik wypełnia ankietę oceny. Wyniki wykorzystuję do poprawiania programów.'],
                  ['Uwagi i reklamacje', `Zgłaszasz je mailem na ${EMAIL}. Każde zgłoszenie rozpatruję i odpowiadam na piśmie.`],
                  ['Dostępność', 'Na prośbę uczestnika ze szczególnymi potrzebami dostosowuję materiały i organizację zajęć.'],
                  ['Dane osobowe', 'Dane uczestników przetwarzam tylko w celu realizacji i rozliczenia szkolenia, zgodnie z RODO.'],
                ].map(([t, d]) => (
                  <li key={t} className="rounded-[24px] bg-[var(--cream)] p-7">
                    <p className="text-[1.125rem] font-semibold">{t}</p>
                    <p className="mt-1.5 text-[1rem] leading-relaxed text-[var(--muted)]">{nb(d)}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>
      <Closing
        title={
          <>
            Porozmawiajmy <span className="grad-text">o&nbsp;szkoleniu dla zespołu.</span>
          </>
        }
        tagline="Szkolenia i doradztwo z AI i automatyzacji dla firm i placówek edukacyjnych."
        links={[
          ['Szkolenia', '#szkolenia'],
          ['Doradztwo', '#doradztwo'],
          ['Przebieg', '#przebieg'],
          ['Prowadzący', '#prowadzacy'],
          ['Jakość', '#jakosc'],
          ['Strona główna', '/'],
        ]}
      />
    </div>
  )
}
