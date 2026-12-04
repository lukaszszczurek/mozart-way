import * as React from 'react'
import { BOOK_HREF, Button, nb } from './primitives'
import { TRAINING_HREF } from './Services'
import NotificationStack from './NotificationStack'

/*
  Pierwszy ekran (sesja pytań z właścicielem 1.12.2026): strona tylko dla edukacji, ale z różnymi usługami.
  Wariant C: tylko tytuł, jedno zdanie i dwa przyciski. Dodany NAD dotychczasową stroną, która zostaje bez zmian
  (decyzja właściciela: „tamtych elementów nie zmieniaj, tylko dodaj te sekcje”). Okno demo jest niżej, w #system.
  Ten sam dzień: „hero powinno być mniej nijakie” → gradient (top-hero-bg). Unoszące się karteczki z logotypami
  i piktogramami wokół tytułu właściciel odrzucił jako „cringe”: „niech na razie będzie gradient tylko”.
  4.12.2026: pod przyciskami stos powiadomień w stylu iPhone’a (NotificationStack), wybór właściciela.
  4.12.2026: podgląd z ilustracją warsztatu (H1, Higgsfield, styl tuszu) do porównania, nie domyślnie:
  /v2?hero=a (tekst po lewej, ilustracja po prawej, powiadomienie na rogu), /v2?hero=b (układ środkowy, ilustracja
  pod przyciskami). Po decyzji właściciela zostaje jedna wersja, a przełącznik do usunięcia.
*/
const MODE = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('hero') : null
const ART = '/v2/hero/warsztat.webp'
// Ilustracja wycięta z tła (zalewanie od krawędzi, białe ubrania w konturach zostają), więc stoi czysto na gradiencie.
// Tylko jej dolny i lewy brzeg (ucięte krzesła, stół i plecy) miękko znikają.
const ART_MASK = {
  WebkitMaskImage: 'linear-gradient(180deg, #000 88%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 7%)',
  WebkitMaskComposite: 'source-in',
  maskImage: 'linear-gradient(180deg, #000 88%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 7%)',
  maskComposite: 'intersect',
} as React.CSSProperties
const ART_ALT = 'Ilustracja: prowadząca szkolenie przy tablicy z karteczkami, zespół placówki z laptopami i notesami'

const Title = ({ className }: { className: string }) => (
  <h1 className={className}>
    Pomagam placówkom edukacyjnym <span className="grad-text">mądrze wdrażać&nbsp;AI.</span>
  </h1>
)
const Lead = ({ className }: { className: string }) => (
  <p className={className}>{nb('Szkolę personel, doradzam, od czego zacząć, i wdrażam system AI, na którym działa moja szkoła korepetycji Sigma Study.')}</p>
)
const Ctas = ({ className }: { className: string }) => (
  <div className={className}>
    <Button href={BOOK_HREF} arrow className="w-full sm:w-auto">
      Umów bezpłatną rozmowę
    </Button>
    <Button href={TRAINING_HREF} variant="outline" className="w-full sm:w-auto">
      Zapytaj o szkolenie
    </Button>
  </div>
)

export default function TopHero() {
  if (MODE === 'a')
    return (
      <section id="top" className="top-hero-bg">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 pb-16 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-20 lg:pt-36">
          <div className="text-center lg:text-left">
            <Title className="display text-[2.5rem] leading-[1.06] sm:text-[3.5rem] lg:text-[4rem] lg:leading-[1.05]" />
            <Lead className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] lg:mx-0" />
            <Ctas className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" />
          </div>
          <div className="mx-auto w-full max-w-[580px]">
            {/* Dół ilustracji miękko znika, a powiadomienie leży na jasnej poduszce: bez twardej krawędzi między nimi. */}
            <img
              src={ART}
              alt={ART_ALT}
              width={1100}
              height={709}
              className="w-full"
              style={ART_MASK}
            />
            <div className="relative -mt-10 hidden px-6 sm:block">
              <NotificationStack className="mt-0" />
            </div>
          </div>
        </div>
      </section>
    )
  if (MODE === 'b')
    return (
      <section id="top" className="top-hero-bg">
        <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-32 sm:px-8 sm:pt-40 lg:pt-40">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Title className="display text-[2.5rem] leading-[1.06] sm:text-[3.5rem] lg:text-[4.5rem] lg:leading-[1.04]" />
            <Lead className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] [text-wrap:balance]" />
            <Ctas className="mt-8 flex w-full flex-wrap items-center justify-center gap-3" />
            <img src={ART} alt={ART_ALT} width={1100} height={1100} className="-mb-6 mt-4 w-full max-w-[520px]" />
          </div>
        </div>
      </section>
    )
  return (
    <section id="top" className="top-hero-bg">
      <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-20 lg:pt-44">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Title className="display text-[2.5rem] leading-[1.06] sm:text-[3.5rem] lg:text-[4.5rem] lg:leading-[1.04]" />
          <Lead className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] [text-wrap:balance]" />
          <Ctas className="mt-8 flex w-full flex-wrap items-center justify-center gap-3" />
          <NotificationStack />
        </div>
      </div>
    </section>
  )
}
