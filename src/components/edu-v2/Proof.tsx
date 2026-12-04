import * as React from 'react'
import { Baby, BookOpenCheck, Car, Check, Languages } from 'lucide-react'
import { BOOK_HREF, Button, Reveal, SectionHead, SystemMark, nb } from './primitives'

/* Ciemne pasmo z jednym zdaniem o efekcie dla właściciela. Bez zmieniającej się końcówki. */
export function Band() {
  return (
    <section className="bg-white">
      <div className="band-indigo rounded-b-[40px] px-5 py-24 text-center text-white sm:px-8 lg:py-36">
        <SystemMark size={64} className="mx-auto shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)]" />
        <h2 className="display mx-auto mt-10 max-w-4xl text-[2.125rem] leading-[1.12] sm:text-5xl lg:text-[4rem] lg:leading-[1.1]">
          Placówka, która działa <span className="grad-text-light">także wtedy, gdy masz wolne.</span>
        </h2>
        <Button href={BOOK_HREF} variant="white" className="mt-10">
          Umów darmową rozmowę
        </Button>
      </div>
    </section>
  )
}

/* Dowód: właściciel i film z jego szkoły. Układ dzielony jak u viktora („A workspace where…”):
   tekst i podpis osoby po lewej, duży panel na gradiencie po prawej. */
export function Founder() {
  return (
    <section id="demo" className="bg-white">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.82fr_1fr] lg:gap-20 lg:py-32">
        <Reveal className="flex flex-col">
          <SectionHead
            align="left"
            pill="Demo"
            title={
              <>
                Zobacz system <span className="grad-text">w akcji.</span>
              </>
            }
            lead="Film pokazuje, jak system załatwia bieżące obowiązki w Sigma Study, mojej szkole korepetycji z matematyki. Trwa nieco ponad minutę."
          />

          <div className="mt-8 border-l border-[var(--line)] pl-6">
            {/* Bez zdjęcia właściciela (jego decyzja 26.11.2026). */}
            <div>
              <p className="text-[1.0625rem] font-semibold">Łukasz Szczurek</p>
              <p className="text-[0.9375rem] text-[var(--muted)]">trener AI, prowadzi Mozart Way i szkołę Sigma Study</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="panel-indigo rounded-[36px] p-4 sm:p-8 lg:p-10">
            <div className="overflow-hidden rounded-[20px] bg-black shadow-[0_0_0_6px_rgba(255,255,255,0.22)]">
              <video
                className="aspect-video w-full"
                src="/v2/system-demo.mp4"
                poster="/v2/system-demo-poster.jpg"
                controls
                playsInline
                preload="none"
              >
                Twoja przeglądarka nie odtwarza filmów. <a href="/v2/system-demo.mp4">Pobierz film</a>.
              </video>
            </div>
            <p className="mt-6 text-center text-[0.9375rem] text-white/90">
              {nb('Bieżące obowiązki placówki w jednym systemie.')}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* Trzy karty z grafiką na gradiencie (viktor: „What makes Viktor a hire”).
   Treść: system sprawdzony w szkole właściciela, dopasowanie do placówki, opieka po starcie. */
export function CardShell({
  panel,
  visual,
  title,
  text,
}: {
  panel: string
  visual: React.ReactNode
  title: string
  text: string
}) {
  return (
    <article className="flex flex-col">
      <div className={`${panel} flex h-64 items-center justify-center overflow-hidden rounded-[28px] p-6 sm:h-72`}>{visual}</div>
      <h3 className="display mt-6 text-[1.625rem] leading-tight tracking-[-0.02em]">{title}</h3>
      <p className="mt-2.5 text-[1.0625rem] leading-relaxed text-[var(--muted)]">{nb(text)}</p>
    </article>
  )
}

export function Why() {
  return (
    <section id="dlaczego" className="bg-[var(--cream)]">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHead
            pill="Dlaczego Mozart Way"
            title={
              <>
                Systemy dla szkół. <span className="grad-text">Zbudowane przez szkołę.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-10 md:grid-cols-3 md:gap-5 lg:mt-16">
          <CardShell
            panel="panel-dusk"
            title="Sprawdzony w mojej szkole"
            text="Na tym systemie działa Sigma Study, moja szkoła korepetycji. Dostajesz to, co u mnie sprawdza się na co dzień."
            visual={
              <div className="ui-card w-full max-w-[19rem] overflow-hidden">
                <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-3 py-2">
                  <span className="size-2 rounded-full bg-[var(--line)]" />
                  <span className="size-2 rounded-full bg-[var(--line)]" />
                  <span className="ml-2 truncate rounded-full bg-[var(--cream)] px-2.5 py-0.5 text-[0.6875rem] text-[var(--muted)]">
                    sigma-study.com
                  </span>
                </div>
                <img
                  src="/v2/sigma-study.webp"
                  alt="Strona Sigma Study, szkoły korepetycji z matematyki"
                  width={1520}
                  height={680}
                  loading="lazy"
                  className="block w-full"
                />
              </div>
            }
          />
          <CardShell
            panel="panel-peach"
            title="Dopasowany do Twojej placówki"
            text="Szkoła korepetycji, szkoła jazdy, kurs językowy albo przedszkole. System działa tak, jak pracuje Twoja placówka."
            visual={
              <ul className="grid w-full max-w-[19rem] grid-cols-2 gap-2.5">
                {([
                  [BookOpenCheck, 'Szkoła korepetycji', '#2563eb'],
                  [Car, 'Szkoła jazdy', '#d97706'],
                  [Languages, 'Kurs językowy', '#7c3aed'],
                  [Baby, 'Przedszkole', '#db2777'],
                ] as const).map(([Icon, t, color]) => (
                  <li key={t} className="flex flex-col items-center gap-2 rounded-[18px] bg-white px-2 py-4 text-center shadow-[0_14px_30px_-16px_rgba(120,60,20,0.45)]">
                    <Icon className="size-7" style={{ color }} strokeWidth={1.8} />
                    <span className="text-[0.8125rem] font-semibold leading-tight">{t}</span>
                  </li>
                ))}
              </ul>
            }
          />
          <CardShell
            panel="panel-indigo"
            title="Wdrożenie i opieka po starcie"
            text="Uruchamiam system za Ciebie i zostaję po starcie. Poprawki i zmiany zgłaszasz do mnie."
            visual={
              <div className="ui-card w-full max-w-[17rem] p-4">
                <p className="flex items-center gap-2.5 text-sm font-semibold">
                  <SystemMark size={28} />
                  Opieka po starcie
                </p>
                <ul className="mt-3 space-y-2">
                  {['Poprawki błędów', 'Zmiany w systemie', 'Jedna osoba do kontaktu'].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] px-3 py-2 text-[0.8125rem]"
                    >
                      <span className="flex size-4 items-center justify-center rounded-full bg-[var(--violet)]">
                        <Check className="size-2.5 text-white" strokeWidth={3.5} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </Reveal>

        <div className="mt-12 flex justify-center lg:mt-16">
          <Button href={BOOK_HREF}>Umów darmową rozmowę</Button>
        </div>
      </div>
    </section>
  )
}
