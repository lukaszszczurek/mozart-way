import * as React from 'react'
import { Check, Clock, FileText, Send, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { nb } from './primitives'
import { Btn, Dot, Ini, Label, Num, ScreenHead, Stat, Switch, Tabs, Tag, Toggle, type Tone, fx, zl } from './demoKit'

/*
  Ekrany systemu w oknie pierwszego ekranu. Układ i elementy pochodzą z prawdziwych ekranów aplikacji
  (te same, co w filmie demo: CRM, lista uczniów, wysłane wiadomości i scenariusze, kalendarz rezerwacji, wypłaty,
  analityka, reklamy, ocena rozmowy), kolory są jasne, w stylu strony (właściciel 27.11.2026: „styl ten, co jest,
  jest okej”, ale „to nie wygląda jak mój system”, „kalendarz niech bardziej wygląda jak na demo”).
  Każdy ekran dostaje `n` (ile kroków AI już się zakończyło) i `focus` (element, nad którym AI właśnie pracuje),
  więc zmiana na ekranie pojawia się w chwili, gdy AI odhacza krok w czacie.
*/
type P = { step: number; n: number; focus: string | null }

const Th = ({ children, className }: { children?: React.ReactNode; className?: string }) => <span className={cn('text-[13px] font-semibold leading-none text-[var(--muted)]', className)}>{children}</span>
const row = 'flex items-center gap-3 border-b border-[var(--line)] px-2 text-[14px] leading-5'

/* ───────── CRM ───────── */

type Lead = [name: string, about: string, source: string, status: string, tone: Tone, next: string]
const LEADS: Lead[] = [
  ['Tomasz Zieliński', 'egzamin ósmoklasisty', 'Reklama', 'Nowe', 'blue', 'Następny krok: telefon dziś między 16:00 a 18:00.'],
  ['Anna Lewandowska', 'syn, 7 klasa', 'Strona', 'Umówiona', 'violet', 'Lekcja próbna w środę o 18:00, przypomnienie ustawione.'],
  ['Michał Kamiński', 'matura 2027', 'Reklama', 'Czeka na płatność', 'warn', 'Link do płatności wysłany wczoraj, przypomnienie wyjdzie jutro.'],
  ['Ewa Szymańska', 'angielski', 'Polecenie', 'Nowe', 'blue', 'Powitanie wysłane, czekamy na wybór terminu.'],
]
const KW_STATUS: Array<[string, Tone]> = [['Nowe', 'blue'], ['Nowe', 'blue'], ['Powitanie wysłane', 'violet'], ['Czeka na płatność', 'warn'], ['Zapisana', 'ok']]
const KW_STEPS: Array<[string, string, number]> = [
  ['10:42', 'Zgłoszenie z reklamy w systemie', 0],
  ['10:43', 'Powitanie wysłane: SMS i e-mail', 2],
  ['10:51', 'Termin wybrany: środa, 14:00', 3],
  ['10:53', 'Płatność 150 zł przyjęta, lekcja w grafiku', 4],
]
const FOLLOW: Array<[string, string]> = [
  ['Maja Krawczyk', 'Po lekcji próbnej bez zakupu od 5 dni'],
  ['Filip Wróbel', 'Brak zakupu lekcji od 9 dni'],
  ['Lena Jabłońska', 'Brak lekcji od 14 dni'],
]
const TASKS = ['Oddzwonić do Tomasza Zielińskiego', 'Wysłać Tomkowi arkusz próbnej matury', 'Sprawdzić grafik pana Michała na grudzień']

export function CrmScreen({ step, n, focus }: P) {
  const [tab, setTab] = React.useState(0)
  const [sel, setSel] = React.useState(-1)
  const [sms, setSms] = React.useState<number[]>([])
  const [done, setDone] = React.useState<number[]>([])
  const inList = step >= 1
  const stages: Array<[string, number]> = [
    ['Nowe', 12 + (inList && n < 3 ? 1 : 0)],
    ['Czeka na płatność', 4 + (n === 3 ? 1 : 0)],
    ['Umówione', 7],
    ['Zapisani', 64 + (n >= 4 ? 1 : 0)],
  ]
  const hot = n === 3 ? 1 : n >= 4 ? 3 : 0
  return (
    <>
      <ScreenHead title="CRM">
        <Tabs items={['Zgłoszenia', 'Do kontaktu', 'Zadania']} active={tab} onPick={setTab} />
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        {tab === 0 && (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {stages.map(([label, count], i) => (
                <div key={label} className={cn('demo-tile relative rounded-[12px] px-3.5 py-3 transition-shadow duration-300', inList && i === hot && fx(focus, 'stage'))}>
                  <p className="truncate text-[13px] leading-none text-[var(--muted)]">{label}</p>
                  <p className="demo-num mt-2.5 text-[22px] leading-none">
                    <Num to={count} />
                  </p>
                </div>
              ))}
            </div>
            <div className={cn(row, 'mt-3 h-8')}>
              <Th className="min-w-0 flex-1">Osoba</Th>
              <Th className="hidden w-[84px] sm:block">Źródło</Th>
              <Th className="shrink-0 text-right sm:w-[132px]">Status</Th>
            </div>
            {inList && (
              <button type="button" aria-pressed={sel === -1} onClick={() => setSel(-1)} className={cn(row, 'demo-btn demo-lead relative h-[46px] w-full rounded-[8px] text-left', sel === -1 && 'bg-[rgba(124,58,237,0.05)]', fx(focus, 'lead'))}>
                <Ini name="Katarzyna Wiśniewska" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">Katarzyna Wiśniewska</span>
                  <span className="block truncate text-[13px] leading-4 text-[var(--muted)]">córka Zosia, matura 2027</span>
                </span>
                <span className="hidden w-[84px] text-[14px] text-[var(--muted)] sm:block">Reklama</span>
                <span className="shrink-0 text-right sm:w-[132px]">
                  <span key={n} className="demo-pop">
                    <Tag tone={KW_STATUS[n][1]}>{KW_STATUS[n][0]}</Tag>
                  </span>
                </span>
              </button>
            )}
            {LEADS.map(([name, about, source, status, tone], i) => (
              <button key={name} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={cn(row, 'demo-btn h-[46px] w-full rounded-[8px] text-left transition-colors duration-150 hover:bg-[rgba(11,15,26,0.03)]', sel === i && 'bg-[rgba(124,58,237,0.05)]', !inList && i === 3 && 'border-0')}>
                <Ini name={name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{name}</span>
                  <span className="block truncate text-[13px] leading-4 text-[var(--muted)]">{about}</span>
                </span>
                <span className="hidden w-[84px] text-[14px] text-[var(--muted)] sm:block">{source}</span>
                <span className="shrink-0 text-right sm:w-[132px]">
                  <Tag tone={tone}>{status}</Tag>
                </span>
              </button>
            ))}
            <div key={sel} className="demo-in mt-3 rounded-[12px] px-3.5 py-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]">
              {sel === -1 ? (
                inList ? (
                  <>
                    <Label>Katarzyna Wiśniewska, historia</Label>
                    <div className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                      {KW_STEPS.filter(([, , at]) => n >= at).map(([time, text]) => (
                        <p key={text} className="demo-in flex items-center gap-2 text-[14px] leading-[18px]">
                          <Dot on size={16} />
                          <span className="tabular-nums text-[var(--muted)]">{time}</span>
                          <span className="min-w-0 flex-1">{text}</span>
                        </p>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-[14px] text-[var(--muted)]">Kliknij osobę, żeby zobaczyć jej następny krok.</p>
                )
              ) : (
                <>
                  <Label>{LEADS[sel][0]}</Label>
                  <p className="mt-2 text-[14px] leading-[18px]">{nb(LEADS[sel][5])}</p>
                </>
              )}
            </div>
          </>
        )}
        {tab === 1 && (
          <div className="demo-in">
            {FOLLOW.map(([name, why], i) => (
              <div key={name} className={cn(row, 'h-[58px]')}>
                <Ini name={name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{name}</span>
                  <span className="block truncate text-[13px] leading-4 text-[var(--muted)]">{why}</span>
                </span>
                {sms.includes(i) ? (
                  <Tag tone="ok">SMS wysłany</Tag>
                ) : (
                  <Btn small onClick={() => setSms((v) => [...v, i])}>
                    Wyślij SMS
                  </Btn>
                )}
              </div>
            ))}
          </div>
        )}
        {tab === 2 && (
          <div className="demo-in">
            {TASKS.map((task, i) => {
              const ok = done.includes(i)
              return (
                <button key={task} type="button" aria-pressed={ok} onClick={() => setDone((v) => (ok ? v.filter((x) => x !== i) : [...v, i]))} className={cn(row, 'demo-btn h-[50px] w-full rounded-[8px] text-left hover:bg-[rgba(11,15,26,0.03)]')}>
                  <Dot on={ok} />
                  <span className={cn('min-w-0 flex-1 transition-colors', ok && 'text-[var(--muted)] line-through')}>{task}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}

/* ───────── Uczniowie ───────── */

type Student = [name: string, guardian: string, tutor: string, lessons: number, last: string, next: string]
const STUDENTS: Student[] = [
  ['Ola Piotrowska', 'Marta Piotrowska', 'Jan Kowalski', 7, '1 lis, 1200 zł', 'czw. 15:00'],
  ['Kuba Malinowski', 'Adam Malinowski', 'Jan Kowalski', 3, '20 paź, 600 zł', 'pt. 13:00'],
  ['Hania Nowicka', 'Ewa Nowicka', 'Jan Kowalski', 5, '27 paź, 1200 zł', 'pt. 14:30'],
  ['Wiktor Bąk', 'Iwona Bąk', 'Magdalena Kowalczyk', 1, '6 paź, 600 zł', 'śr. 16:30'],
  ['Zosia Wiśniewska', 'Katarzyna Wiśniewska', 'Jan Kowalski', 1, '3 lis, 150 zł', 'śr. 14:00'],
  ['Igor Sadowski', 'Paweł Sadowski', 'Piotr Nowak', 0, '6 paź, 600 zł', 'pt. 15:00'],
]
const IGOR = 5

export function StudentsScreen({ n, focus }: P) {
  const [sel, setSel] = React.useState(IGOR)
  const paid = n >= 4
  const igorTag: [string, Tone] = paid ? ['Opłacone', 'ok'] : n === 3 ? ['Przypomnienie wysłane', 'violet'] : ['Zalega 600 zł', 'warn']
  const [name, guardian, , lessons, last, next] = STUDENTS[sel]
  const isIgor = sel === IGOR
  return (
    <>
      <ScreenHead title="Uczniowie">
        <Tag tone="plain">64 uczniów</Tag>
        <Tag tone={paid ? 'ok' : 'warn'}>{paid ? 'Brak zaległości' : '1 zaległość'}</Tag>
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        <div className={cn(row, 'h-8')}>
          <Th className="min-w-0 flex-1">Uczeń</Th>
          <Th className="hidden w-[175px] md:block">Prowadzący</Th>
          <Th className="w-12 text-right">Lekcje</Th>
          <Th className={cn('relative shrink-0 rounded-[6px] py-1.5 text-right sm:w-[158px]', fx(focus, 'col'))}>Płatność</Th>
        </div>
        {STUDENTS.map(([who, parent, tutor, count], i) => (
          <button key={who} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={cn(row, 'demo-btn relative h-[46px] w-full rounded-[8px] text-left transition-colors duration-150 hover:bg-[rgba(11,15,26,0.03)]', sel === i && 'bg-[rgba(124,58,237,0.05)]', i === IGOR && fx(focus, 'igor'))}>
            <Ini name={who} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{who}</span>
              <span className="block truncate text-[13px] leading-4 text-[var(--muted)]">opiekun: {parent}</span>
            </span>
            <span className="hidden w-[175px] truncate text-[14px] text-[var(--muted)] md:block">{tutor}</span>
            <span className="w-12 text-right font-semibold tabular-nums">{i === IGOR ? <Num to={paid ? 4 : 0} /> : count}</span>
            <span className="shrink-0 text-right sm:w-[158px]">
              {i === IGOR ? (
                <span key={igorTag[0]} className="demo-pop">
                  <Tag tone={igorTag[1]}>{igorTag[0]}</Tag>
                </span>
              ) : (
                <Tag tone="ok">Opłacone</Tag>
              )}
            </span>
          </button>
        ))}
        <div key={sel} className="demo-in mt-3 rounded-[12px] px-3.5 py-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]">
          <Label>{name}, karta ucznia</Label>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Stat label="Saldo lekcji">{isIgor ? (paid ? 4 : 0) : lessons}</Stat>
            <Stat label="Ostatnia wpłata" accent={isIgor && paid}>
              {isIgor && paid ? '3 lis, 600 zł' : last}
            </Stat>
            <Stat label="Następna lekcja" className="hidden sm:block">
              {next}
            </Stat>
          </div>
          <p className="mt-2.5 text-[14px] leading-[18px] text-[var(--muted)]">{isIgor ? (n >= 3 ? nb(`Przypomnienie z linkiem do płatności wysłane do: ${guardian}, dziś 09:00.${paid ? ' Wpłata 12:10.' : ''}`) : 'Termin płatności za listopad minął 31 października.') : `Opiekun: ${guardian}. Płatności na bieżąco.`}</p>
        </div>
      </div>
    </>
  )
}

/* ───────── Wiadomości ───────── */

type Sent = [time: string, to: string, what: string, channel: string, at: number]
const TODAY: Sent[] = [
  ['08:00', 'Hania Nowicka', 'Przypomnienie o lekcji', 'SMS', 2],
  ['08:00', 'Kuba Malinowski', 'Przypomnienie o lekcji', 'SMS', 2],
  ['09:00', 'Paweł Sadowski', 'Zaległość w płatności', 'SMS', 3],
  ['10:43', 'Katarzyna Wiśniewska', 'Powitanie', 'SMS', 4],
  ['10:43', 'Katarzyna Wiśniewska', 'Powitanie', 'e-mail', 4],
]
const YESTERDAY: Sent[] = [
  ['18:05', 'Maja Krawczyk', 'Podsumowanie lekcji próbnej', 'SMS', 0],
  ['16:10', 'Tomasz Zieliński', 'Powitanie', 'SMS', 0],
  ['08:00', 'Ola Piotrowska', 'Przypomnienie o lekcji', 'SMS', 0],
]
const FLOWS: Array<[string, string[], string]> = [
  ['Przed lekcją', ['Przypomnienie rano w dniu lekcji'], 'Dziś: 2'],
  ['Nowe zgłoszenie', ['SMS powitalny', 'E-mail powitalny', 'Zadanie dla zespołu'], 'Dziś: 2'],
  ['Zaległa płatność', ['Przypomnienie po 3 dniach', 'Kolejne po 7 dniach'], 'Dziś: 1'],
  ['Po lekcji próbnej', ['Podsumowanie lekcji', 'Wiadomość do rodzica'], 'Wczoraj: 1'],
]

/** Silnik powiadomień: zdarzenie, kiedy wysłać, kanały (SMS, e-mail, aplikacja). */
const ENGINE: Array<[event: string, when: string, channels: boolean[]]> = [
  ['Nowe zgłoszenie', 'od razu', [true, true, false]],
  ['Lekcja dziś', 'rano, 8:00', [true, false, true]],
  ['Lekcja za godzinę', '60 minut przed', [false, false, true]],
  ['Zaległa płatność', 'po 3 i po 7 dniach', [true, true, false]],
  ['Po lekcji próbnej', 'po Twojej zgodzie', [true, true, false]],
  ['Zmiana terminu', 'od razu', [true, true, true]],
]
const CHANNELS = ['SMS', 'E-mail', 'Aplikacja']
const QUEUE: Array<[string, string, string, string]> = [
  ['dziś, 15:00', 'Lekcja za godzinę', 'Hania Nowicka', 'aplikacja'],
  ['dziś, 17:00', 'Lekcja za godzinę', 'Igor Sadowski', 'aplikacja'],
  ['jutro, 8:00', 'Lekcja dziś', 'Zosia Wiśniewska i 1 osoba', 'SMS'],
]
const PIPE: Array<[React.ElementType, string, string]> = [
  [Zap, 'Zdarzenie', 'co się stało'],
  [Clock, 'Reguła', 'kiedy wysłać'],
  [FileText, 'Szablon', 'co napisać'],
  [Send, 'Kanał', 'którędy'],
]

function SentRow({ item, fresh }: { item: Sent; fresh?: boolean }) {
  const [time, to, what, channel] = item
  return (
    <div className={cn(row, 'h-[44px]', fresh && 'demo-in')}>
      <span className="w-10 shrink-0 text-[14px] tabular-nums text-[var(--muted)]">{time}</span>
      <span className="min-w-0 flex-1 truncate font-medium">{to}</span>
      <span className="hidden min-w-0 flex-1 truncate text-[14px] text-[var(--muted)] sm:block">{what}</span>
      <Tag tone="plain">{channel}</Tag>
      <Tag tone="ok" className="hidden md:inline-block">
        Wysłano
      </Tag>
    </div>
  )
}

export function MessagesScreen({ n, focus }: P) {
  const [tab, setTab] = React.useState(0)
  const [on, setOn] = React.useState([true, true, true, true])
  const [rules, setRules] = React.useState(() => ENGINE.map((e) => e[2]))
  const today = TODAY.filter((s) => n >= s[4])
  return (
    <>
      <ScreenHead title="Wiadomości">
        <Tabs items={['Wysłane', 'Silnik powiadomień', 'Scenariusze']} active={tab} onPick={setTab} />
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        {tab === 0 ? (
          <>
            <div className={cn('relative rounded-[12px] px-3 pb-1 pt-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]', fx(focus, 'today'))}>
              <p className="flex items-center justify-between px-2">
                <Label>Dziś, wtorek 3 listopada</Label>
                <span className="text-[14px] font-semibold tabular-nums">
                  Wysłane: <Num to={today.length} />
                </span>
              </p>
              <div className="mt-1 min-h-[220px]">
                {today.length === 0 && <p className="px-2 py-3 text-[14px] text-[var(--muted)]">Jeszcze nic nie wyszło.</p>}
                {today.map((s, i) => (
                  <SentRow key={i} item={s} fresh />
                ))}
              </div>
            </div>
            <Label className="mt-4 px-2">Wczoraj</Label>
            <div className="mt-1 px-1">
              {YESTERDAY.map((s, i) => (
                <SentRow key={i} item={s} />
              ))}
            </div>
          </>
        ) : tab === 1 ? (
          <div className="demo-in">
            <div className="relative grid grid-cols-4 gap-2">
              <span aria-hidden className="absolute inset-x-[12%] top-[21px] h-px bg-[var(--line)]" />
              <span aria-hidden className="demo-flow absolute top-[18px] size-[7px] rounded-full bg-[var(--violet)] shadow-[0_0_0_4px_rgba(124,58,237,0.18)]" />
              {PIPE.map(([Icon, title, sub]) => (
                <div key={title} className="relative flex flex-col items-center text-center">
                  <span className="flex size-[42px] items-center justify-center rounded-[12px] bg-white text-[var(--violet)] shadow-[0_0_0_1px_rgba(11,15,26,0.1),0_4px_10px_-6px_rgba(28,11,87,0.4)]">
                    <Icon aria-hidden className="size-5" strokeWidth={2} />
                  </span>
                  <span className="mt-1.5 text-[14px] font-semibold leading-4">{title}</span>
                  <span className="hidden text-[13px] leading-4 text-[var(--muted)] sm:block">{sub}</span>
                </div>
              ))}
            </div>
            <div className={cn(row, 'mt-3 h-8')}>
              <Th className="min-w-0 flex-1">Zdarzenie</Th>
              <Th className="hidden w-[140px] sm:block">Kiedy</Th>
              {CHANNELS.map((c) => (
                <Th key={c} className="w-[48px] text-center text-[12px] sm:w-[58px] sm:text-[13px]">
                  {c}
                </Th>
              ))}
            </div>
            {ENGINE.map(([event, when], r) => (
              <div key={event} className={cn(row, 'min-h-[40px] py-1')}>
                <span className="min-w-0 flex-1 font-medium leading-4 sm:truncate sm:leading-5">{event}</span>
                <span className="hidden w-[140px] truncate text-[14px] text-[var(--muted)] sm:block">{when}</span>
                {CHANNELS.map((c, k) => {
                  const active = rules[r][k]
                  return (
                    <span key={c} className="flex w-[48px] justify-center sm:w-[58px]">
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-label={`${event}: ${c}`}
                        onClick={() => setRules((v) => v.map((line, i) => (i === r ? line.map((x, j) => (j === k ? !x : x)) : line)))}
                        className={cn('demo-btn relative flex size-7 items-center justify-center rounded-[8px] transition-colors duration-150 before:absolute before:-inset-1.5 before:content-[""]', active ? 'bg-[#12a150] text-white' : 'bg-[var(--cream)] text-[#c4bfce] hover:bg-[#f0e9e3]')}
                      >
                        {active ? <Check aria-hidden className="demo-pop size-4" strokeWidth={3} /> : <span aria-hidden className="h-[2px] w-2.5 rounded-full bg-current" />}
                      </button>
                    </span>
                  )
                })}
              </div>
            ))}
            <p className="mt-3 flex items-center justify-between px-2">
              <Label>W kolejce</Label>
              <span className="flex gap-1.5">
                <Tag tone="ok">Dziś wysłane: 5</Tag>
                <Tag tone="plain">Błędy: 0</Tag>
              </span>
            </p>
            <div className="mt-1 px-1">
              {QUEUE.map(([time, what, to, channel]) => (
                <div key={time + to} className={cn(row, 'h-[38px]')}>
                  <span className="w-[84px] shrink-0 text-[14px] tabular-nums text-[var(--muted)]">{time}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">{to}</span>
                  <span className="hidden min-w-0 flex-1 truncate text-[14px] text-[var(--muted)] sm:block">{what}</span>
                  <Tag tone="plain">{channel}</Tag>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="demo-in">
            <p className="text-[14px] leading-5 text-[var(--muted)]">{nb('Scenariusz ustawiasz raz, potem wiadomości wychodzą same.')}</p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {FLOWS.map(([name, steps, count], i) => (
                <div key={name} className={cn('rounded-[12px] px-3.5 py-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)] transition-opacity duration-200', !on[i] && 'opacity-55')}>
                  <div className="flex items-center gap-3">
                    <p className="min-w-0 flex-1 text-[15px] font-semibold">{name}</p>
                    <span className="text-[13px] tabular-nums text-[var(--muted)]">{on[i] ? count : 'Wyłączony'}</span>
                    <Toggle on={on[i]} label={`Scenariusz: ${name}`} onClick={() => setOn((v) => v.map((x, k) => (k === i ? !x : x)))} />
                  </div>
                  <ol className="mt-2 flex flex-col gap-1.5">
                    {steps.map((s, k) => (
                      <li key={s} className="flex items-center gap-2 text-[14px] leading-[18px]">
                        <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--violet-soft)] text-[12px] font-bold text-[var(--violet-deep)]">{k + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

/* ───────── Kalendarz rezerwacji (układ z prawdziwego ekranu i filmu demo) ───────── */

const DAYS = ['pon. 2.11', 'wt. 3.11', 'śr. 4.11', 'czw. 5.11', 'pt. 6.11']
const DAYS_FULL = ['poniedziałek, 2 listopada', 'wtorek, 3 listopada', 'środa, 4 listopada', 'czwartek, 5 listopada', 'piątek, 6 listopada']
const TODAY_COL = 1
const H0 = 12
const H1 = 20
const ROW = 42
const HEAD = 34
const AXIS = 42
type Kind = 'confirmed' | 'recurring' | 'pending' | 'unpaid'
type Ev = { d: number; h: number; name: string; kind: Kind; first?: boolean }
const EVENTS: Ev[] = [
  { d: 0, h: 15, name: 'Ola Piotrowska', kind: 'recurring' },
  { d: 0, h: 17, name: 'Kuba Malinowski', kind: 'confirmed' },
  { d: 1, h: 16, name: 'Hania Nowicka', kind: 'recurring' },
  { d: 1, h: 18, name: 'Igor Sadowski', kind: 'unpaid' },
  { d: 2, h: 16.5, name: 'Wiktor Bąk', kind: 'confirmed' },
  { d: 3, h: 15, name: 'Ola Piotrowska', kind: 'recurring' },
  { d: 3, h: 17, name: 'Maja Krawczyk', kind: 'pending' },
  { d: 4, h: 13, name: 'Kuba Malinowski', kind: 'confirmed' },
  { d: 4, h: 14.5, name: 'Hania Nowicka', kind: 'recurring' },
  // Nowa lekcja ze sceny: wpada w środę 14:00.
  { d: 2, h: 14, name: 'Zosia Wiśniewska', kind: 'confirmed', first: true },
]
const NEW_EV = EVENTS.length - 1
const AVAIL: Array<[number, number, number]> = [
  [0, 14, 19],
  [1, 15, 20],
  [2, 13, 18],
  [3, 14, 20],
  [4, 12, 16],
]
const KINDS: Record<Kind, [label: string, cls: string, tone: Tone]> = {
  confirmed: ['Potwierdzona', 'bg-[#4f8ef7] text-white shadow-[inset_3px_0_0_#2f6fe0]', 'blue'],
  recurring: ['Stały termin', 'bg-[#10a371] text-white shadow-[inset_3px_0_0_#0b7d55]', 'ok'],
  pending: ['Lekcja próbna', 'bg-[#fcd34d] text-[#3d2c00] shadow-[inset_3px_0_0_#f59e0b]', 'warn'],
  unpaid: ['Nieopłacona', 'bg-[#eef4ff] text-[#1d4fd7] shadow-[inset_0_0_0_1.5px_#8fb4f9]', 'bad'],
}
const hm = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`
const col = (d: number) => `calc(${AXIS}px + (100% - ${AXIS}px) * ${d} / ${DAYS.length})`
const colW = `calc((100% - ${AXIS}px) / ${DAYS.length})`

export function CalendarScreen({ n, focus }: P) {
  const [picked, setPicked] = React.useState<number | null>(null)
  const added = n >= 2
  const sel = picked ?? (added ? NEW_EV : null)
  const E = sel === null ? null : EVENTS[sel]
  return (
    <>
      <ScreenHead title="Kalendarz rezerwacji">
        <Tag tone="ok">
          <Num to={added ? 13 : 12} /> rezerwacji
        </Tag>
        <Tag tone="plain" className="hidden sm:inline-block">
          18 wolnych terminów
        </Tag>
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <p className="flex items-center gap-2 text-[14px] font-semibold">
            <Ini name="Jan Kowalski" size={24} />
            Jan Kowalski, tydzień od 2 do 6 listopada
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--muted)]">
            {(['confirmed', 'recurring', 'pending', 'unpaid'] as Kind[]).map((k) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className={cn('size-2.5 rounded-[3px]', KINDS[k][1])} />
                {KINDS[k][0]}
              </span>
            ))}
          </p>
        </div>
        <div className="relative mt-2.5 overflow-hidden rounded-[12px] shadow-[inset_0_0_0_1px_rgba(11,15,26,0.12)]" style={{ height: HEAD + (H1 - H0) * ROW }}>
          {DAYS.map((d, i) => (
            <React.Fragment key={d}>
              <div className={cn('absolute inset-y-0 border-l border-[var(--line)]', i === TODAY_COL && 'bg-[rgba(124,58,237,0.04)]')} style={{ left: col(i), width: colW }} />
              <div
                className={cn('absolute top-0 flex items-center justify-center border-b-2 text-[13px] font-bold', i === TODAY_COL ? 'border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--violet-deep)]' : 'border-[var(--line)] bg-[var(--cream)]')}
                style={{ left: col(i), width: colW, height: HEAD }}
              >
                <span className="sm:hidden">{d.split(' ')[0]}</span>
                <span className="hidden sm:inline">{d}</span>
              </div>
            </React.Fragment>
          ))}
          {Array.from({ length: H1 - H0 }).map((_, i) => (
            <React.Fragment key={i}>
              <div className="absolute right-0 border-t border-[var(--line)]" style={{ left: AXIS, top: HEAD + i * ROW }} />
              <span className="absolute text-right text-[12px] font-semibold tabular-nums text-[var(--muted)]" style={{ left: 0, width: AXIS - 8, top: HEAD + i * ROW + 3 }}>{`${H0 + i}:00`}</span>
            </React.Fragment>
          ))}
          {AVAIL.map(([d, a, b]) => (
            <div key={d} className={cn('absolute bg-[rgba(16,163,113,0.09)] shadow-[inset_3px_0_0_#7dd3b0] transition-shadow duration-300', d === 2 && fx(focus, 'day'))} style={{ left: `calc(${col(d)} + 2px)`, width: `calc(${colW} - 4px)`, top: HEAD + (a - H0) * ROW, height: (b - a) * ROW }} />
          ))}
          {EVENTS.map((e, i) => {
            if (i === NEW_EV && !added) return null
            return (
              <button
                key={i}
                type="button"
                aria-pressed={sel === i}
                onClick={() => setPicked(i)}
                className={cn(
                  'demo-btn absolute overflow-hidden rounded-[7px] px-1 py-1 text-left transition-[filter,box-shadow] duration-150 hover:brightness-105',
                  KINDS[e.kind][1],
                  i === NEW_EV && 'demo-drop z-[3]',
                  i === NEW_EV && fx(focus, 'new'),
                  sel === i && 'ring-2 ring-[var(--ink)] ring-offset-1',
                )}
                style={{ left: `calc(${col(e.d)} + 4px)`, width: `calc(${colW} - 9px)`, top: HEAD + (e.h - H0) * ROW + 2, height: ROW - 4 }}
              >
                <span className="block text-[12px] font-bold leading-[13px] tabular-nums">{hm(e.h)}</span>
                <span className="block truncate text-[12px] font-medium leading-[15px] tracking-[-0.015em]">
                  <span className="sm:hidden">{e.name.split(' ')[0]}</span>
                  <span className="hidden sm:inline">{e.name}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div key={sel} className="demo-in mt-3 min-h-[78px] rounded-[12px] px-3.5 py-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]">
          {E ? (
            <>
              <p className="flex flex-wrap items-baseline gap-x-2.5 text-[15px] font-semibold">
                {E.name}
                <span className="text-[14px] font-normal text-[var(--muted)]">
                  {DAYS_FULL[E.d]}, {hm(E.h)} · matematyka, 60 minut, online
                </span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {E.first && <Tag tone="violet">Pierwsza lekcja</Tag>}
                <Tag tone={KINDS[E.kind][2]}>{E.kind === 'unpaid' ? 'Nieopłacona' : E.kind === 'pending' ? 'Lekcja próbna' : 'Opłacona'}</Tag>
                {E.kind !== 'unpaid' && (!E.first || n >= 3) && <Tag tone="plain">Link do lekcji wysłany</Tag>}
                {E.first && n >= 4 && <Tag tone="plain">Przypomnienie: śr. 8:00</Tag>}
              </div>
            </>
          ) : (
            <p className="text-[14px] text-[var(--muted)]">Kliknij lekcję, żeby zobaczyć jej szczegóły.</p>
          )}
        </div>
      </div>
    </>
  )
}

/* ───────── Wypłaty ───────── */

export const PAYOUTS: Array<[string, number, number]> = [
  ['Jan Kowalski', 72, 6840],
  ['Magdalena Kowalczyk', 64, 6080],
  ['Piotr Nowak', 58, 5510],
  ['Aleksandra Wójcik', 51, 4845],
  ['Kamil Lis', 36, 3420],
  ['Julia Kaczmarek', 28, 2660],
  ['Bartosz Mazur', 15, 1425],
]

export function PayoutsScreen({ n, focus, paid, onToggle }: P & { paid: boolean[]; onToggle: (i: number) => void }) {
  const left = PAYOUTS.reduce((sum, [, , amount], i) => sum + (paid[i] ? 0 : amount), 0)
  const cell = (id: string) => (focus === id ? 'bg-[var(--violet-soft)]' : '')
  return (
    <>
      <ScreenHead title="Wypłaty prowadzących">
        <Tag tone="plain">Październik 2026</Tag>
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Godziny">{n >= 1 ? <Num to={324} /> : '…'} h</Stat>
          <Stat label="Razem" className={fx(focus, 'total')}>
            {n >= 3 ? <Num to={30780} /> : '…'} zł
          </Stat>
          <Stat label="Do wypłaty" accent>
            {n >= 3 ? <Num to={left} /> : '…'} zł
          </Stat>
        </div>
        <div className={cn(row, 'mt-3 h-8')}>
          <Th className="min-w-0 flex-1">Prowadzący</Th>
          <Th className={cn('hidden w-[64px] rounded-[6px] py-1.5 text-right transition-colors sm:block', cell('hours'))}>Godziny</Th>
          <Th className="hidden w-[76px] text-right sm:block">Stawka</Th>
          <Th className={cn('w-[78px] rounded-[6px] py-1.5 text-right transition-colors', cell('amounts'))}>Wypłata</Th>
          <Th className="w-[86px] text-right sm:w-[92px]">Status</Th>
        </div>
        {PAYOUTS.map(([name, h, amount], i) => (
          <button key={name} type="button" aria-pressed={paid[i]} onClick={() => onToggle(i)} className={cn(row, 'demo-btn h-[42px] w-full rounded-[8px] text-left transition-colors duration-150 hover:bg-[rgba(11,15,26,0.03)]')}>
            <span className="hidden sm:block">
              <Ini name={name} size={26} />
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
            <span className={cn('hidden w-[64px] rounded-[6px] py-1 text-right tabular-nums transition-colors sm:block', cell('hours'))}>{n >= 1 ? <Num to={h} /> : '…'} h</span>
            <span className="hidden w-[76px] text-right text-[14px] tabular-nums text-[var(--muted)] sm:block">95 zł/h</span>
            <span className={cn('w-[78px] rounded-[6px] py-1 text-right font-semibold tabular-nums transition-colors', cell('amounts'))}>{n >= 2 ? <Num to={amount} /> : '…'} zł</span>
            <span className="w-[86px] text-right sm:w-[92px]">
              <Tag tone={paid[i] ? 'ok' : n >= 2 ? 'warn' : 'plain'}>{paid[i] ? 'Opłacone' : n >= 2 ? 'Do wypłaty' : 'Liczę'}</Tag>
            </span>
          </button>
        ))}
        <p className="mt-3 text-[14px] leading-[18px] text-[var(--muted)]">{nb('Liczone tylko z lekcji potwierdzonych jako odbyte. Kliknij osobę, żeby oznaczyć jej wypłatę.')}</p>
      </div>
    </>
  )
}

/* ───────── Analityka ───────── */

/*
  Wykresy po uwagach właściciela z 28.11.2026: „użyj bardziej wykresów” (wzór: panel tygodniowy z viktor.com),
  a potem „coś tu brakuje, żeby to był design 10 na 10, w Viktorze to jakoś lepiej wygląda”. Co poprawiło wygląd:
  jeden kontener z wykresem i kaflami (zamiast pięciu ramek), cyfry krojem nagłówków strony (Outfit, waga 500),
  etykiety małymi literami, wykres z wyraźnym kształtem (dni tygodnia ze szczytem w czwartek), cienkie linie,
  jeden odcień fioletu na danych i jaśniejsze, cieńsze słupki. Wartości są podpisane tekstem.
*/
const WEEKDAYS = ['pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.', 'niedz.']
/** [miesiąc, dopełniacz, przychód według dnia tygodnia, wypłaty, nowi uczniowie]. Pierwszy wiersz służy tylko do porównania. */
const MONTHS: Array<[string, string, number[], number, number]> = [
  ['Lipiec', 'lipca', [5400, 6300, 7200, 7800, 6300, 5300, 3300], 26340, 6],
  ['Sierpień', 'sierpnia', [5600, 6600, 7600, 8400, 6600, 5600, 3500], 27800, 8],
  ['Wrzesień', 'września', [5900, 7000, 8100, 8600, 7200, 5900, 3600], 29320, 7],
  ['Październik', 'października', [6200, 7400, 8900, 9600, 7100, 5800, 3600], 30780, 9],
]
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)
const FUNNEL: Array<[string, number]> = [
  ['Zgłoszenia', 88],
  ['Lekcje próbne', 21],
  ['Zapisani', 9],
]
/** Źródła zgłoszeń w trzech tonach jednego koloru; nazwy i liczby stoją obok. */
const SOURCES: Array<[string, number, string]> = [
  ['Reklamy', 64, '#7c3aed'],
  ['Strona', 17, '#b79cf7'],
  ['Polecenia', 7, '#e2d7fc'],
]
const TUTORS: Array<[string, number]> = [
  ['Jan Kowalski', 10800],
  ['Magdalena Kowalczyk', 9600],
  ['Piotr Nowak', 8700],
  ['Aleksandra Wójcik', 7650],
]

/** Zmiana względem poprzedniego miesiąca. Kolor mówi „dobrze albo źle”, a przy kosztach zostaje szary. */
function Delta({ now, prev, vs, good = true }: { now: number; prev: number; vs: string; good?: boolean | null }) {
  const d = ((now - prev) / prev) * 100
  const up = d >= 0
  const tone = good === null ? 'text-[var(--muted)]' : up === good ? 'text-[#0b7a3b]' : 'text-[#b3261e]'
  return (
    <p className="mt-2 flex items-center gap-1 whitespace-nowrap text-[12.5px] leading-none text-[var(--muted)]">
      <span className={cn('font-semibold tabular-nums', tone)}>
        {up ? '▲' : '▼'} {Math.abs(d).toLocaleString('pl-PL', { maximumFractionDigits: Math.abs(d) >= 10 ? 0 : 1 })}%
      </span>
      {vs}
    </p>
  )
}

const CW = 340
const CH = 232
const PAD = { l: 50, r: 14, t: 14, b: 30 }
const YMAX = 10000
const cx = (i: number) => PAD.l + (i * (CW - PAD.l - PAD.r)) / 6
const cy = (v: number) => PAD.t + (1 - v / YMAX) * (CH - PAD.t - PAD.b)
const line = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${cx(i).toFixed(1)} ${cy(v).toFixed(1)}`).join(' ')
const area = (vals: number[]) => `${line(vals)} L${cx(6)} ${cy(0)} L${cx(0)} ${cy(0)} Z`

/** Przychód według dnia tygodnia: wybrany miesiąc (fiolet) na tle poprzedniego (szary). */
function RevenueChart({ now, prev, names, show }: { now: number[]; prev: number[]; names: [string, string]; show: boolean }) {
  const [hov, setHov] = React.useState<number | null>(null)
  const base = cy(0)
  const tipX = hov === null ? 0 : Math.min(Math.max(cx(hov) - 75, 2), CW - 152)
  return (
    <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full" role="img" aria-label={`Przychód według dnia tygodnia: ${names[0]} i ${names[1]}`} onMouseLeave={() => setHov(null)}>
      <defs>
        <linearGradient id="demo-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c3aed" stopOpacity="0.16" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 5000, 10000].map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={CW - PAD.r} y1={cy(v)} y2={cy(v)} stroke={v ? '#eceaf0' : '#d9d6e0'} strokeWidth="1" />
          <text x={PAD.l - 10} y={cy(v) + 4} textAnchor="end" fontSize="12" fill="#8a8796" className="tabular-nums">
            {v ? `${v / 1000} tys.` : '0'}
          </text>
        </g>
      ))}
      {WEEKDAYS.map((d, i) => (
        <g key={d}>
          <line x1={cx(i)} x2={cx(i)} y1={cy(Math.max(now[i], prev[i]))} y2={base} stroke={hov === i ? '#8a8796' : '#dcd9e3'} strokeWidth="1" strokeDasharray="3 3" />
          <text x={cx(i)} y={CH - 9} textAnchor="middle" fontSize="12" fill={hov === i ? '#0b0f1a' : '#8a8796'}>
            {d}
          </text>
        </g>
      ))}
      <path d={area(prev)} fill="#0b0f1a" fillOpacity="0.035" />
      <path d={line(prev)} fill="none" stroke="#b5b1c0" strokeWidth="1.4" strokeLinejoin="round" />
      {show && (
        <>
          <path className="demo-fade" d={area(now)} fill="url(#demo-area)" />
          <path className="demo-draw" pathLength={1} d={line(now)} fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          {now.map((v, i) => (
            <circle key={i} className="demo-fade" style={{ animationDelay: `${250 + i * 90}ms` }} cx={cx(i)} cy={cy(v)} r={hov === i ? 4.5 : 3.2} fill="#7c3aed" stroke="#fff" strokeWidth="1.5" />
          ))}
        </>
      )}
      {hov !== null && show && (
        <g pointerEvents="none">
          <rect x={tipX} y={0} width="150" height="44" rx="8" fill="#0b0f1a" />
          <text x={tipX + 10} y={18} fontSize="12" fill="#fff" className="tabular-nums">
            {names[0]}: <tspan fontWeight="700">{zl(now[hov])}</tspan>
          </text>
          <text x={tipX + 10} y={35} fontSize="12" fill="#c9c6d3" className="tabular-nums">
            {names[1]}: {zl(prev[hov])}
          </text>
        </g>
      )}
      {WEEKDAYS.map((d, i) => (
        <rect key={d} x={cx(i) - 23} y={0} width="46" height={CH} fill="transparent" onMouseEnter={() => setHov(i)} onClick={() => setHov(i)} />
      ))}
    </svg>
  )
}

export function AnalyticsScreen({ n, focus }: P) {
  const [pick, setPick] = React.useState(2)
  const m = pick + 1
  const [month, , days, payouts, enrolled] = MONTHS[m]
  const [prevName, prevGen, prevDays, prevPayouts, prevEnrolled] = MONTHS[m - 1]
  const revenue = sum(days)
  const prevRevenue = sum(prevDays)
  const vs = `do ${prevGen}`
  const card = 'relative rounded-[14px] px-4 py-3.5 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]'
  const kpi: Array<[string, number, number, boolean | null, string, number]> = [
    ['Przychód', revenue, prevRevenue, true, '', 1],
    ['Wypłaty', payouts, prevPayouts, null, 'kpi1', 2],
    ['Zostaje', revenue - payouts, prevRevenue - prevPayouts, true, 'kpi2', 3],
    ['Nowi uczniowie', enrolled, prevEnrolled, true, '', 4],
  ]
  return (
    <>
      <ScreenHead title="Analityka">
        <Switch items={MONTHS.slice(1).map((x) => x[0])} active={pick} onPick={setPick} />
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        <div className="flex flex-col gap-4 rounded-[18px] p-4 shadow-[0_0_0_1px_rgba(11,15,26,0.08)] md:flex-row md:items-stretch md:p-5">
          <div className={cn('relative min-w-0 flex-1 rounded-[10px]', fx(focus, 'chart'))}>
            <Label>Przychód według dnia tygodnia</Label>
            <div className="mt-2">
              <RevenueChart key={pick} now={days} prev={prevDays} names={[month, prevName]} show={n >= 1} />
            </div>
            <p className="mx-auto mt-1 flex w-fit items-center gap-4 rounded-full bg-[var(--cream)] px-3.5 py-1.5 text-[12.5px] leading-none text-[#4b4857]">
              <span className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 rounded-full bg-[var(--violet)]" />
                {month}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-[1.5px] w-4 rounded-full bg-[#b5b1c0]" />
                {prevName}
              </span>
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2.5 md:w-[286px]">
            {kpi.map(([label, value, prev, good, id, at], i) => (
              <div key={label} className={cn('demo-tile relative flex min-w-0 flex-col justify-center rounded-[12px] px-3.5 py-3', id && fx(focus, id))}>
                <p className="truncate text-[13px] leading-none text-[var(--muted)]">{label}</p>
                <p className={cn('demo-num mt-2.5 whitespace-nowrap leading-none', i === 2 ? 'text-[25px] text-[var(--violet-deep)]' : 'text-[22px]')}>
                  {n >= at ? <Num to={value} /> : '…'}
                  {i < 3 && <span className="text-[0.56em] text-[var(--muted)]"> zł</span>}
                </p>
                {n >= at ? <Delta now={value} prev={prev} vs={vs} good={good} /> : <p className="mt-2 text-[12.5px] leading-none text-[var(--muted)]">liczę</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_1.3fr]">
          <div className={cn(card, fx(focus, 'funnel'))}>
            <Label>Lejek zapisów</Label>
            <div className="mt-3.5 flex flex-col gap-3">
              {FUNNEL.map(([label, count], i) => (
                <div key={label} className="text-[13.5px] leading-none">
                  <p className="flex items-baseline justify-between">
                    <span className="text-[var(--muted)]">{label}</span>
                    <span className="demo-num text-[14px]">{n >= 4 ? <Num to={count} /> : '…'}</span>
                  </p>
                  <span className="mt-2 block h-[5px] overflow-hidden rounded-full bg-[#f3f0f6]">{n >= 4 && <span className="demo-grow block h-full rounded-full" style={{ width: `${(count / FUNNEL[0][1]) * 100}%`, background: ['#7c3aed', '#a889f5', '#cdbcf9'][i], animationDelay: `${i * 140}ms` }} />}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={card}>
            <Label>Skąd zgłoszenia</Label>
            <p className="mt-3 flex items-baseline gap-1.5 leading-none">
              <span className="demo-num text-[22px]">{n >= 4 ? <Num to={sum(SOURCES.map((x) => x[1]))} /> : '…'}</span>
              <span className="text-[13px] text-[var(--muted)]">zgłoszeń</span>
            </p>
            <div className="mt-2.5 flex h-[7px] gap-[2px] overflow-hidden rounded-full bg-[#f3f0f6]">
              {n >= 4 && SOURCES.map(([name, count, color], i) => <span key={name} className="demo-grow h-full first:rounded-l-full last:rounded-r-full" style={{ flex: count, background: color, animationDelay: `${i * 120}ms` }} />)}
            </div>
            <ul className="mt-3 flex flex-col gap-2 text-[13.5px] leading-none">
              {SOURCES.map(([name, count, color]) => (
                <li key={name} className="flex items-center gap-2">
                  <span className="size-2 shrink-0 rounded-full" style={{ background: color }} />
                  <span className="min-w-0 flex-1 truncate text-[var(--muted)]">{name}</span>
                  <span className="demo-num text-[14.5px]">{n >= 4 ? count : '…'}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <Label>Przychód prowadzących</Label>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {TUTORS.map(([name, rev], i) => (
                <div key={name} className="text-[13.5px] leading-none" title={`${name}: ${zl(rev)}`}>
                  <p className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate text-[var(--muted)]">{name}</span>
                    <span className="demo-num shrink-0 text-[14.5px]">{zl(rev)}</span>
                  </p>
                  <span className="mt-1.5 block h-[4px] overflow-hidden rounded-full bg-[#f3f0f6]">
                    <span className="demo-grow block h-full rounded-full" style={{ width: `${(rev / TUTORS[0][1]) * 100}%`, background: i === 0 ? '#7c3aed' : '#b79cf7', animationDelay: `${i * 90}ms` }} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ───────── Reklamy ───────── */

/** [obraz, tytuł, wydane, zgłoszenia, zapisy] */
const ADS: Array<[string, string, number, number, number]> = [
  ['/v2/hero/ads/szukamy-5-maturzystow.webp', 'Szukamy 5 maturzystów', 1200, 34, 12],
  ['/v2/hero/ads/kolejna-jedynka.webp', 'Kolejna jedynka z matmy?', 900, 18, 4],
  ['/v2/hero/ads/korepetytor-byl.webp', 'Korepetytor był. Efektu nie było?', 1050, 15, 3],
  ['/v2/hero/ads/rodzicu-nie-musisz.webp', 'Rodzicu, nie musisz tego rozumieć', 210, 2, 0],
]
const WORST_AD = 2
/** Polska liczba mnoga: 1 zapis, 2–4 zapisy, 5+ zapisów (12–14 też „zapisów”). */
const pl = (k: number, one: string, few: string, many: string) => (k === 1 ? one : k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14) ? few : many)

export function AdsScreen({ n, focus, stopped }: P & { stopped: boolean }) {
  const max = Math.max(...ADS.map(([, , spend, , enrolled]) => (enrolled ? spend / enrolled : 0)))
  return (
    <>
      <ScreenHead title="Reklamy">
        <Tag tone="plain">Ostatnie 30 dni</Tag>
      </ScreenHead>
      <div className="px-4 pb-4 pt-2 sm:px-5">
        <div className={cn('relative grid grid-cols-4 gap-2 rounded-[12px]', fx(focus, 'stats'))}>
          <Stat label="Wydane">{n >= 1 ? <Num to={3360} /> : '…'} zł</Stat>
          <Stat label="Zgłoszenia">{n >= 2 ? <Num to={69} /> : '…'}</Stat>
          <Stat label="Zapisy">{n >= 2 ? <Num to={19} /> : '…'}</Stat>
          <Stat label="Koszt zapisu" accent>
            {n >= 3 ? <Num to={177} /> : '…'} zł
          </Stat>
        </div>
        <div className={cn(row, 'mt-3 h-8')}>
          <Th className="min-w-0 flex-1">Reklama</Th>
          <Th className="hidden w-[175px] sm:block">Wydane i wynik</Th>
          <Th className="w-[150px] text-right">Koszt zapisu ucznia</Th>
        </div>
        <div className={cn('relative rounded-[10px]', fx(focus, 'list'))}>
          {ADS.map(([img, title, spend, leads, enrolled], i) => {
            const cost = enrolled ? Math.round(spend / enrolled) : 0
            const off = stopped && i === WORST_AD
            const [tone, tag]: [Tone, string] = off ? ['off', 'Wstrzymana'] : !enrolled ? ['plain', 'Za mało danych'] : i === 0 ? ['ok', 'Najlepsza'] : i === WORST_AD ? ['bad', 'Najdroższa'] : ['warn', 'Droga']
            return (
              <div key={title} className={cn(row, 'relative h-[74px] rounded-[8px] transition-opacity duration-300', off && 'opacity-55', i === WORST_AD && fx(focus, 'worst'))}>
                <img src={img} alt="" loading="lazy" className="size-[54px] shrink-0 rounded-[8px] object-cover outline outline-1 -outline-offset-1 outline-black/10" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{title}</p>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[var(--cream)]">{n >= 3 && cost > 0 && <span className={cn('demo-grow block h-full rounded-full', i === 0 ? 'bg-[#12a150]' : 'bg-[var(--violet)]')} style={{ width: `${Math.max(8, (cost / max) * 100)}%`, animationDelay: `${i * 90}ms` }} />}</span>
                </div>
                <p className="hidden w-[175px] text-[13px] leading-[17px] tabular-nums text-[var(--muted)] sm:block">
                  {zl(spend)}
                  <br />
                  {n >= 2 ? `${leads} ${pl(leads, 'zgłoszenie', 'zgłoszenia', 'zgłoszeń')}, ${enrolled} ${pl(enrolled, 'zapis', 'zapisy', 'zapisów')}` : '…'}
                </p>
                <div className="flex w-[150px] flex-col items-end gap-1.5">
                  <span className="text-[15px] font-bold tabular-nums">{n >= 3 ? (cost ? zl(cost) : 'brak') : '…'}</span>
                  {n >= 4 && (
                    <span key={tag} className="demo-pop">
                      <Tag tone={tone}>{tag}</Tag>
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ───────── Czat z uczniami (zamiast „Rozmów”, prośba właściciela 1.12.2026: „daj wiadomości od uczniów i interakcje z nimi”) ───────── */

type Msg = { who: 'U' | 'AI' | 'SYS'; text: string; at?: number }
type Thread = { name: string; last: string; time: string; status: [string, Tone]; msgs: Msg[] }
// Wątek 0 rozgrywa się w scenie (`at` = od którego kroku AI widać wiadomość); pozostałe są już obsłużone.
const THREADS: Thread[] = [
  {
    name: 'Ola Piotrowska',
    last: 'Mogę przełożyć jutrzejszą lekcję?',
    time: '19:40',
    status: ['Przeniesiona', 'ok'],
    msgs: [
      { who: 'U', text: 'Dzień dobry, mogę przełożyć jutrzejszą lekcję? Mam próbną maturę.' },
      { who: 'AI', text: 'Jasne, Olu. Pan Jan ma wolne w czwartek o 17:00 albo w piątek o 15:00. Który termin pasuje?', at: 2 },
      { who: 'U', text: 'Czwartek 17:00.', at: 3 },
      { who: 'SYS', text: 'Lekcja przeniesiona na czwartek 5.11, 17:00. Pan Jan i rodzic dostali informację.', at: 4 },
    ],
  },
  {
    name: 'Kuba Malinowski',
    last: 'Nie rozumiem zadania 4 z pracy domowej.',
    time: '18:12',
    status: ['Notatka dla prowadzącego', 'violet'],
    msgs: [
      { who: 'U', text: 'Nie rozumiem zadania 4 z pracy domowej.' },
      { who: 'AI', text: 'Wysyłam Ci podpowiedź krok po kroku. Pan Jan zacznie od tego zadania na piątkowej lekcji.' },
      { who: 'SYS', text: 'Notatka dla Jana Kowalskiego: zacząć od zadania 4.' },
    ],
  },
  {
    name: 'Hania Nowicka',
    last: 'Ile lekcji zostało mi w pakiecie?',
    time: '16:05',
    status: ['Odpowiedziane', 'plain'],
    msgs: [
      { who: 'U', text: 'Ile lekcji zostało mi w pakiecie?' },
      { who: 'AI', text: 'Zostały Ci 3 z 8 lekcji. Najbliższa we wtorek o 16:00.' },
    ],
  },
  {
    name: 'Maja Krawczyk',
    last: 'Czy na próbną trzeba coś przygotować?',
    time: '11:30',
    status: ['Odpowiedziane', 'plain'],
    msgs: [
      { who: 'U', text: 'Czy na lekcję próbną trzeba coś przygotować?' },
      { who: 'AI', text: 'Wystarczy zeszyt i ostatni sprawdzian, jeśli go masz. Link do lekcji przyjdzie SMS-em godzinę wcześniej.' },
      { who: 'SYS', text: 'Przypomnienie ustawione: czwartek 16:00.' },
    ],
  },
]

export function ChatScreen({ n, focus }: P) {
  const [sel, setSel] = React.useState(0)
  const T = THREADS[sel]
  const live = sel === 0
  const msgs = T.msgs.filter((m) => !live || (m.at ?? 0) <= n)
  const typing = live && n >= 1 && n < 2
  return (
    <>
      <ScreenHead title="Czat z uczniami">
        <Tag tone="ok">
          <Num to={n >= 4 ? 4 : 3} /> z 4 obsłużone
        </Tag>
        <Tag tone="plain" className="hidden sm:inline-block">
          Średnia odpowiedź: 40 s
        </Tag>
      </ScreenHead>
      <div className="flex flex-col gap-3 px-4 pb-4 pt-2 sm:px-5 lg:flex-row">
        <div className={cn('relative flex shrink-0 flex-col rounded-[12px] lg:w-[250px]', fx(focus, 'inbox'))}>
          {THREADS.map((t, i) => {
            const unread = i === 0 && n < 1
            return (
              <button key={t.name} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className={cn(row, 'demo-btn relative h-[64px] w-full rounded-[8px] text-left transition-colors duration-150 hover:bg-[rgba(11,15,26,0.03)]', sel === i && 'bg-[rgba(124,58,237,0.05)]')}>
                <Ini name={t.name} size={32} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className={cn('truncate', unread ? 'font-bold' : 'font-medium')}>{t.name}</span>
                    <span className="shrink-0 text-[12px] tabular-nums text-[var(--muted)]">{t.time}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className={cn('block min-w-0 flex-1 truncate text-[13px]', unread ? 'font-semibold text-[var(--ink)]' : 'text-[var(--muted)]')}>{t.last}</span>
                    {unread && <span className="size-2 shrink-0 rounded-full bg-[var(--violet)]" />}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        <div className={cn('relative flex min-h-[300px] min-w-0 flex-1 flex-col rounded-[12px] px-3 py-3 shadow-[0_0_0_1px_rgba(11,15,26,0.08)]', live && fx(focus, 'reply', 'moved'))}>
          <p className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
            <span className="flex items-center gap-2 text-[15px] font-semibold">
              <Ini name={T.name} size={26} />
              {T.name}
            </span>
            {(!live || n >= 4) && (
              <span key={sel} className="demo-pop">
                <Tag tone={T.status[1]}>{T.status[0]}</Tag>
              </span>
            )}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {msgs.map((m, i) =>
              m.who === 'SYS' ? (
                <p key={`${sel}-${i}`} className="demo-in flex items-start gap-2 self-center rounded-[10px] bg-[#e4f6ea] px-3 py-2 text-[13px] font-medium leading-[18px] text-[#0b7a3b]">
                  <Check className="mt-px size-4 shrink-0" strokeWidth={2.5} />
                  {nb(m.text)}
                </p>
              ) : m.who === 'U' ? (
                <p key={`${sel}-${i}`} className="demo-in mr-10 self-start rounded-[14px] rounded-bl-[4px] bg-[var(--cream)] px-3 py-2 text-[14px] leading-5">
                  {nb(m.text)}
                </p>
              ) : (
                <div key={`${sel}-${i}`} className="demo-in ml-10 flex flex-col items-end gap-1.5 self-end">
                  <p className="rounded-[14px] rounded-br-[4px] bg-[var(--violet)] px-3 py-2 text-[14px] leading-5 text-white">{nb(m.text)}</p>
                  <span className="text-[12px] text-[var(--muted)]">Odpisał system</span>
                </div>
              ),
            )}
            {typing && (
              <p className="demo-in ml-10 self-end rounded-[14px] rounded-br-[4px] bg-[var(--violet-soft)] px-3 py-2 text-[14px] font-medium leading-5 text-[var(--violet-deep)]">Sprawdza grafik…</p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
