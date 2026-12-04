import * as React from 'react'
import { BarChart3, CalendarDays, Inbox, Megaphone, MessageCircle, MessagesSquare, Users, Wallet } from 'lucide-react'
import { Btn, Done, Script, timeline } from './demoKit'
import { AdsScreen, AnalyticsScreen, CalendarScreen, ChatScreen, CrmScreen, MessagesScreen, PAYOUTS, PayoutsScreen, StudentsScreen } from './demoScreens'

/*
  Sceny okna w pierwszym ekranie (DemoWindow). Historia decyzji właściciela, wszystkie z 27.11.2026:
  1. Po ciemnej, dokładnej kopii systemu: „zrób wszystko w tym stylu graficznym” (okno z viktor.com), „tak jak
     w Viktorze liczy się efekt”. Powstała jasna „rozmowa z efektem”.
  2. „Fajny kierunek, ale teraz totalnie nic nie pokazuje to”: doszedł panel systemu obok rozmowy.
  3. „Coś jeszcze tu nie siedzi”; w pytaniach doprecyzował: „to nie wygląda jak mój system”, „za mało efektu”,
     „rozmowa w formie czatu z boku”, menu = ekrany systemu, „animacja AI, który myśli, coś analizuje,
     i wizualizacja efektu, klient kupuje efekt”, na końcu „przed i po” z czasem i liczbami.
  Stąd obecna forma: scena = ekran systemu (demoScreens) + czat AI (Script w demoKit). AI wypisuje kroki
  i odhacza je, a ekran zmienia się w tej samej chwili (`n` = ile kroków zakończonych, `focus` = nad czym pracuje).
  - Czasy „ręcznie” w karcie „przed i po” to SZACUNKI autora strony, nie dane od klientów. Właściciel wybrał
    wariant z liczbami i ma je zatwierdzić albo poprawić przed publikacją.
  - Przyciski działają (zasada właściciela: nic martwego). Osoby i kwoty to przykładowe dane z filmu demo.
  - Zasady treści: prosto, bez nazw technologii, bez myślników i emoji, bez linków do Sigma Study.
*/
type ViewProps = { step: number }
/** `at` = chwile (ms) kolejnych kroków sceny; scena jest gotowa, gdy `step === at.length`. */
export type Scene = { id: string; label: string; icon: React.ElementType; at: number[]; sec: number; View: React.FC<ViewProps> }

/** Stan ekranu wynikający z kroku sceny: ile kroków AI zakończonych i który element jest podświetlony. */
const at = (step: number, foci: string[]) => ({
  step,
  n: Math.max(0, Math.min(foci.length, step - 2)),
  focus: step >= 2 && step - 2 < foci.length ? foci[step - 2] : null,
})

function Crm({ step }: ViewProps) {
  return (
    <>
      <CrmScreen {...at(step, ['lead', 'lead', 'lead', 'stage'])} />
      <Script
        step={step}
        event={{ icon: Inbox, title: 'Nowe zgłoszenie z reklamy', text: 'Katarzyna Wiśniewska: szukam korepetycji z matematyki dla córki, matura 2027.', time: '10:42' }}
        thinks={['Czytam zgłoszenie z reklamy', 'Wysyłam powitanie: SMS i e-mail', 'Podaję wolne terminy, rodzic wybiera środę 14:00', 'Przyjmuję płatność 150 zł i wpisuję lekcję do grafiku']}
        summary="Katarzyna Wiśniewska jest zapisana. Od zgłoszenia do opłaconej lekcji minęło 11 minut."
        manual={['oddzwonić', 'ustalić termin', 'wysłać dane do przelewu', 'wpisać do kalendarza']}
        before="ok. 25 min"
        after="0 min"
      />
    </>
  )
}

function Students({ step }: ViewProps) {
  return (
    <>
      <StudentsScreen {...at(step, ['col', 'igor', 'igor', 'igor'])} />
      <Script
        step={step}
        event={{ icon: Users, title: 'Minął termin płatności', text: 'Igor Sadowski, 600 zł za lekcje w listopadzie.', time: '09:00' }}
        thinks={['Sprawdzam wpłaty za listopad', 'Znajduję zaległość: Igor Sadowski, 600 zł', 'Wysyłam przypomnienie z linkiem do płatności', 'Wpłata przyszła, księguję 4 lekcje']}
        summary="Przypomnienie poszło samo, a tata Igora zapłacił tego samego dnia. Nikt nie dzwonił."
        manual={['sprawdzić przelewy', 'napisać do rodzica', 'odhaczyć w arkuszu']}
        before="ok. 10 min"
        after="0 min"
      />
    </>
  )
}

function Messages({ step }: ViewProps) {
  return (
    <>
      <MessagesScreen {...at(step, ['today', 'today', 'today', 'today'])} />
      <Script
        step={step}
        event={{ icon: MessagesSquare, title: 'Początek dnia', text: 'Wtorek, 3 listopada. W grafiku jest 6 lekcji.', time: '08:00' }}
        thinks={['Sprawdzam dzisiejszy grafik', 'Wysyłam przypomnienia o lekcjach', 'Przypominam o zaległej płatności', 'Witam nowe zgłoszenie: SMS i e-mail']}
        summary="Dziś wyszło 5 wiadomości. Żadnej nie trzeba było pisać ręcznie."
        manual={['przejrzeć grafik', 'napisać 5 wiadomości', 'pilnować godzin wysyłki']}
        before="ok. 15 min dziennie"
        after="0 min"
      />
    </>
  )
}

function Calendar({ step }: ViewProps) {
  return (
    <>
      <CalendarScreen {...at(step, ['day', 'day', 'new', 'new'])} />
      <Script
        step={step}
        event={{ icon: CalendarDays, title: 'Opłacona rezerwacja', text: 'Katarzyna Wiśniewska wybrała termin dla Zosi i zapłaciła za lekcję.', time: '10:53' }}
        thinks={['Sprawdzam wolne terminy Jana Kowalskiego', 'Wpisuję lekcję: środa, 14:00', 'Wysyłam link do lekcji uczennicy i rodzicowi', 'Ustawiam przypomnienie na środę 8:00']}
        summary="Lekcja Zosi jest w grafiku Jana Kowalskiego. Nikt niczego nie przepisywał."
        manual={['pytać o termin', 'czekać na odpowiedź', 'wpisać lekcję', 'wysłać link']}
        before="ok. 6 wiadomości"
        after="0 wiadomości"
      />
    </>
  )
}

function Payouts({ step }: ViewProps) {
  const [paid, setPaid] = React.useState<boolean[]>(() => PAYOUTS.map(() => false))
  const all = paid.every(Boolean)
  return (
    <>
      <PayoutsScreen {...at(step, ['hours', 'amounts', 'total'])} paid={paid} onToggle={(i) => setPaid((v) => v.map((x, k) => (k === i ? !x : x)))} />
      <Script
        step={step}
        event={{ icon: Wallet, title: 'Koniec miesiąca', text: 'Październik zamknięty, czas na wypłaty prowadzących.', time: '18:00' }}
        thinks={['Zliczam lekcje potwierdzone jako odbyte', 'Mnożę godziny przez stawki', 'Sumuję wypłaty za październik']}
        summary="Wypłaty policzone: 7 osób, 324 godziny, 30 780 zł. Zostaje je zatwierdzić."
        manual={['zebrać listy lekcji', 'policzyć godziny 7 osób', 'przemnożyć przez stawki']}
        before="ok. 2 godz."
        after="1 kliknięcie"
      >
        {all ? (
          <>
            <Done>Wypłaty opłacone</Done>
            <Btn small onClick={() => setPaid(PAYOUTS.map(() => false))}>
              Cofnij
            </Btn>
          </>
        ) : (
          <Btn primary onClick={() => setPaid(PAYOUTS.map(() => true))}>
            Oznacz jako opłacone
          </Btn>
        )}
      </Script>
    </>
  )
}

function Analytics({ step }: ViewProps) {
  return (
    <>
      <AnalyticsScreen {...at(step, ['chart', 'kpi1', 'kpi2', 'funnel'])} />
      <Script
        step={step}
        event={{ icon: BarChart3, title: 'Koniec miesiąca', text: 'Podsumowanie października.', time: '18:05' }}
        thinks={['Zbieram przychód z płatności', 'Odejmuję wypłaty prowadzących', 'Liczę, ile zostaje', 'Sprawdzam lejek zapisów']}
        summary="Październik zamknięty. Po wypłatach zostaje 17 820 zł, czyli 37% przychodu."
        manual={['wyciągi z banku', 'arkusz z wypłatami', 'ręczne sumy']}
        before="ok. 1,5 godz."
        after="0 min"
      />
    </>
  )
}

function Ads({ step }: ViewProps) {
  const [choice, setChoice] = React.useState<null | 'stop' | 'keep'>(null)
  return (
    <>
      <AdsScreen {...at(step, ['stats', 'list', 'list', 'worst'])} stopped={choice === 'stop'} />
      <Script
        step={step}
        event={{ icon: Megaphone, title: 'Cotygodniowy przegląd reklam', text: 'Ostatnie 30 dni, 4 reklamy.', time: '09:15' }}
        thinks={['Pobieram wydatki z 4 reklam', 'Łączę reklamy z zapisami uczniów', 'Liczę koszt zapisu dla każdej reklamy', 'Wskazuję najdroższą']}
        summary="Jedna reklama przyprowadza ucznia za 100 zł, inna za 350 zł. Wstrzymać najdroższą?"
        manual={['panel reklam', 'arkusz z zapisami', 'liczenie kosztu zapisu']}
        before="ok. 1 godz."
        after="1 decyzja"
      >
        {choice === null ? (
          <>
            <Btn primary onClick={() => setChoice('stop')}>
              Wstrzymaj
            </Btn>
            <Btn onClick={() => setChoice('keep')}>Zostaw</Btn>
          </>
        ) : (
          <>
            <Done>{choice === 'stop' ? 'Wstrzymana' : 'Obie działają dalej'}</Done>
            <Btn small onClick={() => setChoice(null)}>
              Cofnij
            </Btn>
          </>
        )}
      </Script>
    </>
  )
}

function Chat({ step }: ViewProps) {
  return (
    <>
      <ChatScreen {...at(step, ['inbox', 'reply', 'reply', 'moved'])} />
      <Script
        step={step}
        event={{ icon: MessageCircle, title: 'Wiadomość od uczennicy', text: 'Ola Piotrowska: mogę przełożyć jutrzejszą lekcję? Mam próbną maturę.', time: '19:40' }}
        thinks={['Czytam wiadomość Oli', 'Sprawdzam wolne terminy pana Jana', 'Proponuję dwa terminy, Ola wybiera czwartek 17:00', 'Przenoszę lekcję i daję znać prowadzącemu i rodzicowi']}
        summary="Lekcja Oli jest przeniesiona na czwartek. Ola dostała odpowiedź po 40 sekundach, wieczorem, bez Twojego udziału."
        manual={['odczytać wiadomość wieczorem', 'sprawdzić grafik', 'przepisać lekcję', 'napisać do prowadzącego']}
        before="ok. 10 min"
        after="0 min"
      />
    </>
  )
}

/** Menu okna = ekrany systemu. Kolejność według tego, o co właściciele placówek pytali na rozmowach; „Reklamy” i „Czat z uczniami” to prośby właściciela strony. */
export const SCENES: Scene[] = [
  { id: 'crm', label: 'CRM', icon: Inbox, at: timeline(4, false), sec: 12, View: Crm },
  { id: 'uczniowie', label: 'Uczniowie', icon: Users, at: timeline(4, false), sec: 12, View: Students },
  { id: 'wiadomosci', label: 'Wiadomości', icon: MessagesSquare, at: timeline(4, false), sec: 12, View: Messages },
  { id: 'kalendarz', label: 'Kalendarz', icon: CalendarDays, at: timeline(4, false), sec: 12, View: Calendar },
  { id: 'wyplaty', label: 'Wypłaty', icon: Wallet, at: timeline(3, true), sec: 12, View: Payouts },
  { id: 'analityka', label: 'Analityka', icon: BarChart3, at: timeline(4, false), sec: 12, View: Analytics },
  { id: 'reklamy', label: 'Reklamy', icon: Megaphone, at: timeline(4, true), sec: 13, View: Ads },
  { id: 'czat', label: 'Czat z uczniami', icon: MessageCircle, at: timeline(4, false), sec: 13, View: Chat },
]
