import * as React from 'react'
import {
  AppNav,
  Btn,
  C,
  CheckBox,
  Count,
  FakeSelect,
  I,
  LINE,
  MUTED,
  Missing,
  NOPE,
  NameAvatar,
  Overline,
  Panel,
  Pill,
  SubTabs,
  SysCtx,
  TUTOR_TABS,
  Table,
  Tick,
  ZOOM,
  al,
  ring,
  useSys,
  zl,
  type Ctx,
  type St,
  type Sys,
} from './systemKit'
import { Classrooms, FirstLessons, Lessons, Marketing, STUDENTS, Setters, StudentsList, Tresci, moreMissing } from './SystemMore'

export { SYS_INIT } from './systemKit'
export type { Sys } from './systemKit'

/* Ekrany przepisane z filmu demo. Klocki i stan: systemKit.tsx. Ekrany dopisane z prawdziwej aplikacji: SystemMore.tsx. */

/* ---------- CRM (CrmScreen + TasksScreen) ---------- */

type Lead = { name: string; mail: string; phone: string; src: string; status: 'new' | 'called'; when: string; tries: string; added: string }
const NEW_LEAD: Lead = { name: 'Katarzyna Wiśniewska', mail: 'k.wisniewska@gmail.com', phone: '+48 512 384 207', src: 'Meta · Matura 2027', status: 'new', when: 'Dziś 16:00–18:00', tries: '0/3', added: 'teraz' }
const LEADS: Lead[] = [
  { name: 'Tomasz Zieliński', mail: 'tomek.zielinski@wp.pl', phone: '+48 601 220 914', src: 'Meta · Egzamin 8-klasisty', status: 'new', when: 'Po 17:00', tries: '1/3', added: '12 min temu' },
  { name: 'Anna Lewandowska', mail: 'anna.lew@onet.pl', phone: '+48 698 117 450', src: 'Strona WWW', status: 'new', when: 'Rano', tries: '0/3', added: '1 godz. temu' },
  { name: 'Michał Kamiński', mail: 'm.kaminski@gmail.com', phone: '+48 723 905 318', src: 'Meta · Matura 2027', status: 'called', when: 'Jutro 18:00', tries: '2/3', added: '3 godz. temu' },
  { name: 'Ewa Szymańska', mail: 'ewa.szymanska@o2.pl', phone: '+48 534 662 081', src: 'Ręcznie', status: 'new', when: '—', tries: '0/3', added: 'wczoraj' },
  { name: 'Paweł Dąbrowski', mail: 'pawel.d@gmail.com', phone: '+48 507 431 296', src: 'Meta · Egzamin 8-klasisty', status: 'new', when: 'Weekend', tries: '1/3', added: 'wczoraj' },
  { name: 'Natalia Mazur', mail: 'natalia.mazur@icloud.com', phone: '+48 665 210 773', src: 'Strona WWW', status: 'new', when: 'Po 16:00', tries: '0/3', added: '2 dni temu' },
]
const STAGES: Array<[string, number, string]> = [
  ['Nowe', 13, '#10B981'],
  ['Czeka na płatność', 4, '#A78BFA'],
  ['Umówione', 7, '#60A5FA'],
  ['Zapisani', 64, '#E5E7EB'],
]
const CRM_COLS = '44px 1.5fr 1.35fr 1.45fr 1fr 1fr 0.55fr 0.8fr'
const CRM_HEAD = ['', 'Imię i nazwisko', 'Email / telefon', 'Źródło', 'Status', 'Kiedy dzwonić', 'Kontakt', 'Dodany ↓']

type Follow = { name: string; cand?: boolean; reason: string; tone: 'warning' | 'error'; card: 'ucznia' | 'leada' }
const FOLLOWS: Follow[] = [
  { name: 'Maja Krawczyk', reason: 'Po próbnej bez zakupu od 5 dni', tone: 'warning', card: 'ucznia' },
  { name: 'Filip Wróbel', reason: 'Saldo 0 · brak zakupu od 9 dni', tone: 'error', card: 'ucznia' },
  { name: 'Lena Jabłońska', reason: 'Brak lekcji od 14 dni', tone: 'warning', card: 'ucznia' },
  { name: 'Tymon Górski', cand: true, reason: 'Brak zakupu kredytów od 7 dni', tone: 'warning', card: 'leada' },
]
type Task = { kind: string; title: string; due: string; late?: boolean }
const TASKS: Task[] = [
  { kind: 'Zadzwonić', title: 'Oddzwonić do Katarzyny Wiśniewskiej', due: 'czw., 5.11, 10:00' },
  { kind: 'Wysłać', title: 'Wysłać Tomkowi arkusz próbnej matury', due: 'wt., 3.11, 18:00', late: true },
  { kind: 'Sprawdzić', title: 'Sprawdzić grafik pana Michała na grudzień', due: 'pt., 6.11' },
]

function SrcChip({ src }: { src: string }) {
  const meta = src.startsWith('Meta')
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6.4, height: 30, padding: '0 10.4px', borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 13.5, fontWeight: 500, whiteSpace: 'nowrap' }}>
      <I n={meta ? 'Facebook' : src === 'Ręcznie' ? 'EditNote' : 'Language'} s={17} c={meta ? '#60A5FA' : MUTED} />
      {src}
    </div>
  )
}

function LeadStatus({ s }: { s: Lead['status'] }) {
  const c = s === 'new' ? '#34D399' : '#E5E7EB'
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6.4, height: 30, padding: '0 11.2px', borderRadius: 15, background: al(c, 0.1), color: c, fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>
      {s === 'new' ? <span style={{ width: 8, height: 8, borderRadius: '50%', background: c }} /> : <I n="Phone" s={15} />}
      {s === 'new' ? 'Nowy' : 'Po telefonie'}
    </div>
  )
}

function Leads() {
  const { s, set, still } = useSys()
  const rows = s.leadIn ? [NEW_LEAD, ...LEADS] : LEADS
  return (
    <>
      <div style={{ display: 'flex', gap: 9.6, marginTop: 17.6 }}>
        {STAGES.map(([label, n, c], i) => (
          <div
            key={label}
            className="sys-hit"
            onClick={() => i > 0 && set({ toast: 'W podglądzie jest lista z etapu „Nowe”.' })}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              height: 42,
              padding: '0 8px 0 12.8px',
              borderRadius: 21,
              background: i === 0 ? al(c, 0.12) : 'transparent',
              border: `1px solid ${i === 0 ? al(c, 0.45) : LINE}`,
            }}
          >
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
            <span style={{ fontSize: 14.5, fontWeight: 700, color: i === 0 ? c : '#E5E7EB' }}>{label}</span>
            <span style={{ minWidth: 30, height: 26, padding: '0 6.4px', borderRadius: 13, background: '#2C313A', color: i === 0 ? c : '#E5E7EB', display: 'grid', placeItems: 'center', fontSize: 13.5, fontWeight: 800 }}>
              {i === 0 && !s.leadIn ? 12 : n}
            </span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 9.6, marginTop: 17.6, marginBottom: 16 }}>
        <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ display: 'flex', alignItems: 'center', gap: 8, border: `1px solid ${LINE}`, borderRadius: 12, padding: '0 12px', width: 270, background: C.paper }}>
          <I n="Search" s={20} c={MUTED} />
          <span style={{ fontSize: 13.5, color: '#6B7280' }}>Imię, e-mail lub telefon…</span>
        </div>
        <FakeSelect label="Status" value="Wszystkie" w={170} />
        <FakeSelect label="Źródło" value="Wszystkie" w={170} />
        <FakeSelect label="Kampania" value="Wszystkie" w={190} />
        <FakeSelect label="Kiedy dzwonić" value="Wszyscy" w={170} />
        <FakeSelect label="Świeżość" value="Wszyscy" w={150} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: CRM_COLS, padding: '0 16px', height: 44, alignItems: 'center', background: '#272B33', borderRadius: 12, fontSize: 13, fontWeight: 700, color: MUTED }}>
        {CRM_HEAD.map((h, i) => (
          <div key={i} style={{ paddingRight: 8 }}>
            {h}
          </div>
        ))}
      </div>
      {rows.map((l) => {
        const isNew = l === NEW_LEAD
        const ch = s.checked.includes(l.name)
        return (
          <div
            key={l.name}
            className={`sys-row${isNew && !still ? ' sys-lead-in' : ''}`}
            onClick={() => set({ drawer: l.name, ring: null })}
            style={{ display: 'grid', gridTemplateColumns: CRM_COLS, padding: '0 16px', minHeight: 72, alignItems: 'center', borderBottom: `1px solid ${LINE}` }}
          >
            <div>
              <div
                className="sys-hit"
                onClick={(e) => {
                  e.stopPropagation()
                  set({ checked: ch ? s.checked.filter((n) => n !== l.name) : [...s.checked, l.name] })
                }}
                style={{ width: 18, height: 18, border: `2px solid ${ch ? C.primary : '#4A515D'}`, background: ch ? C.primary : 'transparent', borderRadius: 5, display: 'grid', placeItems: 'center' }}
              >
                {ch && <I n="Check" s={14} c="#04150E" />}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingRight: 8 }}>
              <NameAvatar name={l.name} size={40} />
              <span style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap' }}>{l.name}</span>
            </div>
            <div style={{ paddingRight: 8 }}>
              <div style={{ fontSize: 13.5 }}>{l.mail}</div>
              <div style={{ fontSize: 12.5, color: MUTED }}>{l.phone}</div>
            </div>
            <div>
              <SrcChip src={l.src} />
            </div>
            <div>
              <LeadStatus s={l.status} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{l.when}</div>
            <div>
              <span style={{ display: 'inline-flex', alignItems: 'center', height: 26, padding: '0 8.8px', borderRadius: 13, border: `1px solid ${LINE}`, fontSize: 12.5, fontWeight: 600, color: MUTED }}>{l.tries}</span>
            </div>
            <div style={{ fontSize: 13.5, color: MUTED }}>{l.added}</div>
          </div>
        )
      })}
    </>
  )
}

function Tasks() {
  const { s, set } = useSys()
  const follows = FOLLOWS.filter((f) => !s.fGone.includes(f.name))
  const tasks = TASKS.filter((t) => !s.tGone.includes(t.title))
  return (
    <div style={{ paddingTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 17, fontWeight: 700 }}>Follow-upy ({follows.length})</div>
        <Btn small variant="outlined" icon="Settings">
          Reguły w Kolejności
        </Btn>
      </div>
      {follows.map((fu) => {
        const sent = s.sms.includes(fu.name)
        return (
          <div
            key={fu.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              border: `1px solid ${C.divider}`,
              borderRadius: 12,
              padding: '10.4px 16px',
              marginBottom: 8,
              background: sent ? al(C.primary, 0.05) : C.paper,
              transition: 'background-color .3s',
            }}
          >
            <div style={{ fontSize: 14.5, fontWeight: 700, minWidth: 190 }}>{fu.name}</div>
            {fu.cand && <Pill color={C.text2} label="Kandydat" h={24} fs={12} />}
            <Pill color={fu.tone === 'error' ? C.error : C.warningDark} label={fu.reason} variant="soft" h={26} fs={12.5} />
            <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ fontSize: 12.5, color: C.primary, fontWeight: 600, marginLeft: 8 }}>
              Karta {fu.card} →
            </div>
            <div style={{ flex: 1 }} />
            {sent ? (
              <Pill color={C.primary} icon="CheckCircle" label="SMS wysłany" variant="soft" h={30} fs={12.5} />
            ) : (
              <div
                className="sys-hit"
                onClick={() => set({ sms: [...s.sms, fu.name], toast: `SMS z przypomnieniem wysłany: ${fu.name}` })}
                style={{ width: 36, height: 36, borderRadius: 10, display: 'grid', placeItems: 'center', color: C.primary, background: al(C.primary, 0.06) }}
              >
                <I n="Sms" s={20} />
              </div>
            )}
            <div className="sys-hit" onClick={() => set({ fGone: [...s.fGone, fu.name] })}>
              <I n="DeleteOutline" s={21} c={C.text2} />
            </div>
          </div>
        )
      })}

      <div style={{ fontSize: 17, fontWeight: 700, marginTop: 24, marginBottom: 8 }}>Zadania ({tasks.length})</div>
      <Overline>Do zrobienia ({tasks.length})</Overline>
      <div style={{ fontSize: 13, color: C.text2, marginTop: 4, marginBottom: 12 }}>Ustalenia z Twoich rozmów telefonicznych i zadania dodane przez Ciebie z karty tematu.</div>
      {tasks.map((t) => {
        const open = s.taskOpen === t.title
        return (
          <div
            key={t.title}
            style={{
              border: `1px solid ${C.divider}`,
              borderLeft: `3px solid ${t.late ? C.warning : C.primary}`,
              borderRadius: 10,
              marginBottom: 8,
              padding: '0 16px',
              overflow: 'hidden',
              height: open ? 122 : 58,
              transition: 'height .28s cubic-bezier(.22,1,.36,1)',
              background: C.paper,
            }}
          >
            <div className="sys-hit" onClick={() => set({ taskOpen: open ? null : t.title })} style={{ display: 'flex', alignItems: 'center', gap: 9.6, height: 56 }}>
              <Pill color={t.kind === 'Zadzwonić' ? C.primary : C.text2} label={t.kind} variant={t.kind === 'Zadzwonić' ? 'filled' : 'soft'} h={24} fs={12} />
              <Pill color={C.text2} label="Ręczne" h={24} fs={12} />
              <div style={{ fontSize: 14.5, fontWeight: 700 }}>{t.title}</div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 13.5, color: t.late ? C.warningDark : C.text2, fontWeight: t.late ? 600 : 500 }}>{t.due}</div>
              <I n="ExpandMore" c={C.text2} st={{ transform: `rotate(${open ? 180 : 0}deg)`, transition: 'transform .28s' }} />
            </div>
            <div style={{ display: 'flex', gap: 9.6, paddingBottom: 12 }}>
              <Btn small variant="outlined">
                Przejdź do tematu →
              </Btn>
              <Btn small icon="TaskAlt" on={() => set({ tGone: [...s.tGone, t.title], taskOpen: null, toast: 'Zadanie oznaczone jako zrobione' })}>
                Zrobione
              </Btn>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function leadSteps(l: Lead): string[] {
  const first = l.src.startsWith('Meta') ? 'Lead z reklamy w systemie' : l.src === 'Ręcznie' ? 'Lead dodany do systemu' : 'Zgłoszenie ze strony w systemie'
  return [first, 'Powitanie wysłane: e-mail + SMS', 'Termin lekcji ustalony', 'Link do płatności wysłany']
}

function Crm() {
  const { s, set } = useSys()
  const lead = [NEW_LEAD, ...LEADS].find((l) => l.name === s.drawer) ?? null
  const shown = React.useRef<Lead>(NEW_LEAD)
  if (lead) shown.current = lead
  const L = shown.current
  const done = L === NEW_LEAD ? (s.tick ? 2 : 1) : L.status === 'called' ? 3 : 2
  const open = !!lead && s.crmTab === 0
  const nTasks = TASKS.length + FOLLOWS.length - s.tGone.length - s.fGone.length
  const meta = L.src.startsWith('Meta')
  return (
    <>
      <div style={{ padding: '20px 32px 0' }}>
        <div style={{ background: C.paper, borderRadius: 20, border: `1px solid ${LINE}`, padding: '24px 24px 0', height: 900, overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14.4 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: al(C.primary, 0.14), border: `1px solid ${al(C.primary, 0.4)}`, display: 'grid', placeItems: 'center' }}>
                <I n="ContactPhone" s={26} c={C.primary} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>CRM</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn small variant="outlined" icon="Facebook" st={{ borderColor: LINE }}>
                Pobierz leady z Meta
              </Btn>
              <Btn small icon="Bolt">
                Zapisz szybko
              </Btn>
              <Btn small variant="outlined" icon="Add" st={{ borderColor: LINE }}>
                Dodaj leada
              </Btn>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16, borderBottom: `1px solid ${LINE}` }}>
            {(
              [
                ['ContactPhone', 'Lekcje indywidualne'],
                ['EventNote', 'Pierwsze lekcje'],
                ['HourglassEmpty', 'Nieopłacone pierwsze lekcje'],
                ['HowToReg', 'Zapisani'],
                ['TaskAlt', `Zadania i follow-upy (${nTasks})`],
              ] as Array<[string, string]>
            ).map(([icon, label], i) => {
              if (i === 2 || i === 3) return null
              const on = i === s.crmTab
              return (
                <div
                  key={i}
                  className="sys-hit"
                  onClick={() => set({ crmTab: i, drawer: null, ring: null })}
                  style={{ display: 'flex', alignItems: 'center', gap: 7.2, padding: '11.2px 12px', fontSize: 15, fontWeight: 700, color: on ? C.primary : MUTED, borderBottom: on ? `3px solid ${C.primary}` : '3px solid transparent' }}
                >
                  <I n={icon} s={19} />
                  {label}
                </div>
              )
            })}
          </div>
          {s.crmTab === 0 ? <Leads /> : s.crmTab === 1 ? <FirstLessons /> : s.crmTab === 4 ? <Tasks /> : <Missing inner label={['', 'Pierwsze lekcje', 'Nieopłacone pierwsze lekcje', 'Zapisani'][s.crmTab]} icon={['', 'EventNote', 'HourglassEmpty', 'HowToReg'][s.crmTab]} />}
        </div>
      </div>

      {/* Karta leada (LeadDetailDrawer) */}
      <div
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.32)', zIndex: 2, opacity: open ? 1 : 0, pointerEvents: 'none', transition: 'opacity .4s' }}
      />
      <div
        data-drawer
        style={{
          position: 'absolute',
          zIndex: 2,
          top: 0,
          right: 0,
          bottom: 0,
          width: 540,
          background: C.paper,
          boxShadow: '-12px 0 40px rgba(0,0,0,0.18)',
          transform: `translateX(${open ? 0 : 560}px)`,
          transition: 'transform .45s cubic-bezier(.22,1,.36,1)',
          padding: '28px 28px 0',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>{L.name}</div>
            <Pill
              color={meta ? '#60A5FA' : C.text2}
              icon={meta ? 'Facebook' : L.src === 'Ręcznie' ? 'EditNote' : 'Language'}
              label={meta ? 'Reklama Meta' : L.src === 'Ręcznie' ? 'Dodany ręcznie' : 'Strona WWW'}
              variant="soft"
              h={36}
              fs={17}
              st={{ marginTop: 12 }}
            />
          </div>
          <div className="sys-hit" onClick={() => set({ drawer: null, ring: null })}>
            <I n="Close" s={30} c={C.text2} />
          </div>
        </div>
        <div style={{ background: C.bg, borderRadius: 24, padding: '12px 20px', marginTop: 28 }}>
          {leadSteps(L).map((t, i) => {
            const ok = i < done
            return (
              <div key={t} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '16px 12px', margin: '0 -12px', borderRadius: 14, ...ring(s.ring === 'welcome' && i === 1 && L === NEW_LEAD) }}>
                <div style={{ width: 32, height: 32, flexShrink: 0 }}>{ok ? <Tick size={32} /> : <div style={{ width: 32, height: 32, borderRadius: '50%', border: `2px dashed ${C.borderMedium}` }} />}</div>
                <div style={{ fontSize: 24, fontWeight: ok ? 700 : 500, color: ok ? C.text : C.text2, whiteSpace: 'nowrap' }}>{t}</div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ---------- Tutorzy (PayoutsScreen + TutorQueueScreen) ---------- */

const PAY: Array<[string, number, number, number, number]> = [
  ['Jan Kowalski', 14, 58, 6840, 70],
  ['Magdalena Kowalczyk', 9, 55, 6080, 64],
  ['Piotr Nowak', 12, 46, 5510, 57],
  ['Aleksandra Wójcik', 8, 43, 4845, 51],
  ['Kamil Lis', 6, 30, 3420, 35],
  ['Julia Kaczmarek', 5, 23, 2660, 28],
  ['Bartosz Mazur', 3, 12, 1425, 15],
]

function Payouts() {
  const { s, set } = useSys()
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div className="sys-hit" onClick={() => set({ toast: 'W podglądzie jest październik 2026.' })} style={{ border: `1px solid ${C.borderMedium}`, borderRadius: 12, padding: '4.8px 12.8px', width: 240, position: 'relative' }}>
          <div style={{ fontSize: 10.5, color: C.text2 }}>Miesiąc</div>
          <div style={{ fontSize: 14.5, fontWeight: 500 }}>październik 2026</div>
          <I n="KeyboardArrowDown" c={C.text2} st={{ position: 'absolute', right: 10, top: 14 }} />
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ background: C.primaryLight, color: '#fff', borderRadius: 24, padding: '12.8px 32px', textAlign: 'center', minWidth: 200 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>
              <Count to={324} dec={1} suffix="h" />
            </div>
            <div style={{ fontSize: 12.5, opacity: 0.9 }}>Łączna liczba godzin</div>
          </div>
          <div style={{ background: C.primaryLight, color: C.text, borderRadius: 24, padding: '12.8px 32px', textAlign: 'center', minWidth: 220 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>
              <Count to={30780} suffix=" zł" />
            </div>
            <div style={{ fontSize: 12.5 }}>Łączne wypłaty</div>
          </div>
        </div>
      </div>
      <Table
        rise
        rowH={60}
        cols={[
          { label: 'Korepetytor', w: '1.5fr' },
          { label: 'Rezerwacje', w: '1fr' },
          { label: 'Stałe lekcje', w: '1fr' },
          { label: 'Godziny (akt./maks.)', w: '1fr' },
          { label: 'Stawka (PLN/h)', w: '0.9fr' },
          { label: 'Wypłata', w: '0.8fr' },
          { label: 'Zweryfikowane', w: '1.1fr' },
          { label: 'Opłacone', w: '0.6fr', align: 'center' },
        ]}
        rowSt={(i) => ({ backgroundColor: s.paid[i] ? al(C.primary, 0.04) : 'transparent' })}
        rows={PAY.map(([n, r, st, pay, ver], i) => {
          const h = r + st
          return [
            <div key="n" style={{ display: 'flex', alignItems: 'center', gap: 9.6 }}>
              <NameAvatar name={n} size={34} />
              <span style={{ fontSize: 14.5, fontWeight: 700 }}>{n}</span>
            </div>,
            <Pill key="r" color={C.primary} label={`${r} (${r}.0h)`} h={24} fs={12} />,
            <Pill key="s" color={C.primary} label={`${st} (${st}.0h)`} h={24} fs={12} />,
            <div key="h" style={{ fontSize: 13.5, fontWeight: 700 }}>
              {h}.0h <span style={{ color: C.text2, fontWeight: 500 }}>/ {Math.ceil((h + 6) / 10) * 10}h</span>
            </div>,
            <div key="st" style={{ fontSize: 13.5, color: C.text2 }}>
              95 zł/h
            </div>,
            <div key="p" style={{ fontSize: 13.5, fontWeight: 700, color: C.primary }}>
              {zl(pay)}
            </div>,
            <div key="v">
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>
                {ver}/{h}
              </div>
              <div style={{ fontSize: 11.5, color: C.text2 }}>
                {ver}.0h · {zl(ver * 95)}
              </div>
            </div>,
            <div key="c" style={{ display: 'grid', placeItems: 'center' }}>
              <CheckBox on={s.paid[i]} onClick={() => set({ paid: s.paid.map((p, j) => (j === i ? !p : p)) })} />
            </div>,
          ]
        })}
      />
    </>
  )
}

const QUEUE = [
  { name: 'Jan Kowalski', mail: 'jan.kowalski@sigma-study.com', now: 20, max: 20 },
  { name: 'Magdalena Kowalczyk', mail: 'm.kowalczyk@sigma-study.com', now: 16, max: 20 },
  { name: 'Piotr Nowak', mail: 'piotr.nowak@sigma-study.com', now: 14.5, max: 18 },
  { name: 'Aleksandra Wójcik', mail: 'a.wojcik@sigma-study.com', now: 9, max: 16 },
  { name: 'Kamil Lis', mail: 'kamil.lis@sigma-study.com', now: 6, max: 15 },
]
const Q_ROW = 74
const Q_COLS = '90px 2fr 1fr 1fr 1.2fr'

function Queue() {
  const { s, set, scale } = useSys()
  const [drag, setDrag] = React.useState<{ id: number; from: number; y0: number; dy: number } | null>(null)
  const n = QUEUE.length
  /** Kolejność po upuszczeniu przeciąganego wiersza `dy` pikseli sceny od miejsca startu. */
  const orderAt = (d: { id: number; from: number }, dy: number) => {
    const target = Math.max(0, Math.min(n - 1, Math.round(d.from + dy / Q_ROW)))
    const rest = s.order.filter((id) => id !== d.id)
    rest.splice(target, 0, d.id)
    return rest
  }
  const preview = drag ? orderAt(drag, drag.dy) : s.order
  const drop = (y?: number) => {
    if (!drag) return
    const next = orderAt(drag, y === undefined ? drag.dy : (y - drag.y0) / scale)
    if (next.join() !== s.order.join()) set({ order: next, qDirty: true, qSaved: false })
    setDrag(null)
  }
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Kolejka aktywnych korepetytorów</div>
          <div style={{ fontSize: 13.5, color: C.text2, marginTop: 3.2, maxWidth: 860 }}>
            Przeciągnij i upuść wiersze, aby zmienić kolejność. Korepetytorzy z wyższym priorytetem są przypisywani do nowych uczniów jako pierwsi.
          </div>
        </div>
        <Btn small icon="Save" st={{ opacity: s.qDirty || s.qSaved ? 1 : 0.55 }} on={() => set({ qSaved: true, qDirty: false, toast: 'Kolejność zapisana' })}>
          {s.qSaved ? 'Zapisano ✓' : 'Zapisz kolejność'}
        </Btn>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: Q_COLS, padding: '0 16px', height: 46, alignItems: 'center', background: C.bg, borderBottom: `2px solid ${C.divider}`, fontWeight: 600, fontSize: 13 }}>
        <span>#</span>
        <span>Tutor</span>
        <span>Bieżący tydzień</span>
        <span>Maksimum</span>
        <span>Status</span>
      </div>
      <div style={{ position: 'relative', height: Q_ROW * n }}>
        {QUEUE.map((t, id) => {
          const dragging = drag?.id === id
          const pos = dragging ? Math.max(-0.2, Math.min(n - 0.8, drag.from + drag.dy / Q_ROW)) : preview.indexOf(id)
          const full = t.now >= t.max
          return (
            <div
              key={t.name}
              onPointerDown={(e) => {
                try {
                  e.currentTarget.setPointerCapture(e.pointerId)
                } catch {
                  /* zdarzenie bez prawdziwego wskaźnika */
                }
                setDrag({ id, from: s.order.indexOf(id), y0: e.clientY, dy: 0 })
              }}
              onPointerMove={(e) => dragging && setDrag({ ...drag, dy: (e.clientY - drag.y0) / scale })}
              onPointerUp={(e) => dragging && drop(e.clientY)}
              onLostPointerCapture={() => dragging && drop()}
              onPointerCancel={() => setDrag(null)}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: pos * Q_ROW,
                height: Q_ROW,
                display: 'grid',
                gridTemplateColumns: Q_COLS,
                alignItems: 'center',
                padding: '0 16px',
                borderBottom: `1px solid ${C.divider}`,
                background: dragging ? '#272B33' : full ? C.paper : '#1D2A2A',
                boxShadow: dragging ? '0 16px 40px rgba(0,0,0,.45)' : 'none',
                transform: dragging ? 'scale(1.02)' : 'none',
                borderRadius: dragging ? 10 : 0,
                zIndex: dragging ? 5 : 1,
                cursor: dragging ? 'grabbing' : 'grab',
                touchAction: 'pan-x',
                transition: dragging ? 'box-shadow .15s, transform .15s' : 'top .25s cubic-bezier(.22,1,.36,1), box-shadow .15s, transform .15s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6.4 }}>
                <I n="DragIndicator" c={dragging ? C.primary : C.disabled} />
                <span style={{ fontSize: 22, fontWeight: 800 }}>{Math.round(pos) + 1}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9.6 }}>
                <NameAvatar name={t.name} size={38} />
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 12.5, color: C.text2 }}>{t.mail}</div>
                </div>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 700 }}>{t.now.toString().replace('.', ',')}h</div>
              <div style={{ fontSize: 14.5, color: C.text2 }}>{t.max}h</div>
              <div>{full ? <Pill color={C.text2} icon="CheckCircleOutline" label="Cel osiągnięty" h={26} /> : <Pill color={C.primary} icon="PersonSearch" label="Szuka uczniów" h={26} />}</div>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 20, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 13.5, color: C.text2, marginRight: 8 }}>Przydzielanie nowych uczniów:</span>
        {['Kolejka aktywnych (manualna)', 'Losowo (z dostępnych)', 'Po ocenie administratora', 'Po najmniejszym zapełnieniu'].map((l, i) => (
          <div key={l} className="sys-hit" onClick={() => set({ mode: i })}>
            <Pill color={i === s.mode ? C.primary : C.text2} label={l} variant={i === s.mode ? 'soft' : 'outlined'} h={28} fs={12.5} />
          </div>
        ))}
      </div>
    </>
  )
}

const TUT_TABS: Array<[string, string]> = [
  ['School', 'Lista korepetytorów (7)'],
  ['Payment', 'Wypłaty'],
  ['Queue', 'Kolejka aktywnych'],
  ['LocalOffer', 'Kody promocyjne (3)'],
  ['Rule', 'Zasady tutorów'],
  ['VpnKey', 'Dostęp (2)'],
]

function Tutors() {
  const { s, set } = useSys()
  return (
    <div style={{ padding: '24px 32px 0' }}>
      <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Panel Administratora</div>
      <Panel st={{ padding: 24 }}>
        <SubTabs items={TUT_TABS} only={[1, 2]} active={s.tutTab} onTab={(i) => set({ tutTab: i })} st={{ marginBottom: 20 }} />
        {s.tutTab === 1 ? <Payouts /> : s.tutTab === 2 ? <Queue /> : <Missing inner label={TUT_TABS[s.tutTab][1]} icon={TUT_TABS[s.tutTab][0]} />}
      </Panel>
    </div>
  )
}

/* ---------- Analityka (AnalyticsScreen) ---------- */

const FUNNEL: Array<[string, number, string]> = [
  ['Nowe', 12, C.info],
  ['Czeka na płatność', 4, C.warning],
  ['Umówione', 7, C.primary],
  ['Do decyzji', 3, C.warning],
  ['Zapisani', 64, C.primary],
  ['Stracone', 9, C.error],
]
const KPI: Array<[icon: string, color: string, label: string, v: number, sub: string]> = [
  ['TrendingUp', C.primary, 'Przychód', 48600, '324 lekcji · 324.0 h'],
  ['Payments', C.warning, 'Wypłaty tutorów', 30780, 'Koszt szkoły za te lekcje'],
  ['AccountBalance', C.primary, 'Zysk netto', 17820, 'Marża 37%'],
]
const AN_TUTORS: Array<[string, number, number, number]> = [
  ['Jan Kowalski', 72, 10800, 6840],
  ['Magdalena Kowalczyk', 64, 9600, 6080],
  ['Piotr Nowak', 58, 8700, 5510],
  ['Aleksandra Wójcik', 51, 7650, 4845],
]
const PERIODS: Array<[string, 1 | 3 | 6 | 12]> = [
  ['Bieżący miesiąc', 1],
  ['Ostatnie 3 miesiące', 3],
  ['Ostatnie 6 miesięcy', 6],
  ['Ostatnie 12 miesięcy', 12],
]

function Analytics() {
  const { s, set, still } = useSys()
  const m = s.months
  return (
    <div style={{ padding: '24px 32px 0' }}>
      <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Panel Administratora</div>
      <Panel st={{ padding: 24, marginBottom: 20 }}>
        <Overline>Lejek zapisów</Overline>
        <div style={{ fontSize: 13.5, color: C.text2, marginTop: 4, marginBottom: 16 }}>Ilu ludzi stoi na każdym etapie zapisu — od pierwszego kontaktu do stałych lekcji.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
          {FUNNEL.map(([label, n, c], i) => (
            <div
              key={label}
              className={`sys-hit${still ? '' : ' sys-rise'}`}
              onClick={() => set({ role: 'admin', nav: 4, crmTab: 0, drawer: null, ring: null })}
              style={{ background: C.bg, borderRadius: 12, padding: 16, border: `1px solid ${al(c, 0.18)}`, animationDelay: `${0.1 + i * 0.07}s` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6.4 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                <span style={{ fontSize: 12.5, color: C.text2, fontWeight: 500 }}>{label}</span>
              </div>
              <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
                <Count to={n} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel st={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <Overline>Zarobki szkoły</Overline>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ display: 'flex', border: `1px solid ${C.divider}`, borderRadius: 10, overflow: 'hidden', fontSize: 13, fontWeight: 600 }}>
              {PERIODS.map(([l, v], i) => (
                <div
                  key={l}
                  className="sys-hit"
                  onClick={() => set({ months: v, ring: null })}
                  style={{ padding: '7.2px 12.8px', background: v === m ? al(C.primary, 0.1) : 'transparent', color: v === m ? C.primary : C.text2, borderRight: i < 3 ? `1px solid ${C.divider}` : 'none' }}
                >
                  {l}
                </div>
              ))}
            </div>
            <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ border: `1px solid ${C.borderMedium}`, borderRadius: 12, padding: '4.8px 12.8px', minWidth: 190, position: 'relative' }}>
              <div style={{ fontSize: 10.5, color: C.text2, lineHeight: 1.2 }}>Tutor</div>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>Wszyscy tutorzy</div>
              <I n="KeyboardArrowDown" c={C.text2} st={{ position: 'absolute', right: 10, top: 12 }} />
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
          {KPI.map(([icon, c, label, v, sub], i) => (
            <div key={label} style={{ border: `1px solid ${C.divider}`, borderRadius: 16, padding: 20, display: 'flex', gap: 16, alignItems: 'center', background: C.paper, ...ring(s.ring === 'profit' && i === 2) }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: al(c, 0.12), color: c, display: 'grid', placeItems: 'center' }}>
                <I n={icon} s={26} />
              </div>
              <div>
                <Overline st={{ color: C.text2 }}>{label}</Overline>
                <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: i === 2 ? C.primaryLight : C.text, fontVariantNumeric: 'tabular-nums' }}>
                  <Count to={v * m} suffix=" zł" />
                </div>
                <div style={{ fontSize: 12.5, color: C.text2 }}>{i === 0 ? `${324 * m} lekcji · ${(324 * m).toFixed(1)} h` : sub}</div>
              </div>
            </div>
          ))}
        </div>
        <Table
          rowH={54}
          cols={[
            { label: 'Korepetytor', w: '1.6fr' },
            { label: 'Lekcje', w: '0.7fr', align: 'right' },
            { label: 'Godziny', w: '0.7fr', align: 'right' },
            { label: 'Przychód', w: '1fr', align: 'right' },
            { label: 'Wypłata', w: '1fr', align: 'right' },
            { label: 'Zysk', w: '1fr', align: 'right' },
          ]}
          rows={AN_TUTORS.map(([n, l, rev, pay]) => [
            <div key="n" style={{ fontSize: 13.5, fontWeight: 500 }}>
              {n}
            </div>,
            l * m,
            `${(l * m).toFixed(1)} h`,
            zl(rev * m),
            zl(pay * m),
            <div key="z" style={{ fontSize: 13.5, fontWeight: 600, color: C.primaryLight }}>
              {zl((rev - pay) * m)}
            </div>,
          ])}
        />
      </Panel>
    </div>
  )
}

/* ---------- Uczniowie: karta ucznia (StudentCardScreen) ---------- */

const STU_TABS = ['Dane', 'Płatności', 'Kalendarz i lekcje', 'Czat', 'Regulamin', 'Dokumenty']
const STU_PAY: string[][] = [
  ['5 lis 2026', 'Wykorzystanie', '−1', '—', '7', 'Lekcja 5.11, 15:00 · Meet ✓', 'kredyty'],
  ['2 lis 2026', 'Wykorzystanie', '−1', '—', '8', 'Lekcja 2.11, 15:00 · Meet ✓', 'kredyty'],
  ['1 lis 2026', 'Zakup kredytów', '+8', '1200,00 zł', '9', 'Pakiet 8 lekcji', 'Stripe'],
  ['29 paź 2026', 'Wykorzystanie', '−1', '—', '1', 'Lekcja 29.10, 15:00 · Meet ✓', 'kredyty'],
  ['3 wrz 2026', 'Zakup kredytów', '+12', '1800,00 zł', '12', 'Pakiet 12 lekcji', 'Stripe'],
]
const STU_LESSONS: string[][] = [
  ['poniedziałek, 9 lis 2026, 15:00', 'Matematyka · 60 min', 'stała', 'Potwierdzona'],
  ['czwartek, 5 lis 2026, 15:00', 'Matematyka · 60 min', 'stała', 'Odbyta (opłacona)'],
  ['poniedziałek, 2 lis 2026, 15:00', 'Matematyka · 60 min', 'stała', 'Odbyta (opłacona)'],
]

function KV({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8.4px 0', borderBottom: `1px solid ${al(C.divider, 0.7)}` }}>
      <div style={{ fontSize: 13.5, color: C.text2 }}>{k}</div>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
    </div>
  )
}

function Student() {
  const { s, set } = useSys()
  const nope = () => set({ toast: NOPE })
  const stu = STUDENTS[s.student ?? 0]
  const ini = stu.name
    .split(' ')
    .map((w) => w[0])
    .join('')
  return (
    <div style={{ padding: '24px 32px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div className="sys-hit" onClick={() => set({ student: null })}>
          <I n="ArrowBack" c={C.text2} />
        </div>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: al(C.primary, 0.12), color: C.primary, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 20 }}>{ini}</div>
        <div style={{ fontSize: 26, fontWeight: 700 }}>{stu.name}</div>
        <Pill color={C.primary} label={`Kredyty: ${stu.credits}`} h={28} fs={13} />
        <div style={{ fontSize: 13, color: C.text2 }}>Matematyka: {stu.credits} · Fizyka: 0</div>
        <div style={{ flex: 1 }} />
        <Btn small variant="outlined">
          Koryguj kredyty
        </Btn>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 9.6, marginLeft: 96, color: C.text2, fontSize: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6.4 }}>
          <I n="Email" s={18} /> {stu.mail}
          <span className="sys-hit" onClick={() => set({ toast: 'Skopiowano adres e-mail' })}>
            <I n="ContentCopy" s={15} />
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6.4 }}>
          <I n="Phone" s={18} /> +48 601 552 918
        </div>
        <div>
          Opiekun: <b style={{ color: C.text }}>{stu.guardian}</b>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 4, borderBottom: `1px solid ${C.divider}`, marginTop: 20, marginBottom: 20 }}>
        {STU_TABS.slice(0, 2).map((l, i) => (
          <div
            key={l}
            className="sys-hit"
            onClick={() => set({ stuTab: i })}
            style={{ padding: '11.2px 20px', fontSize: 15, fontWeight: 600, color: i === s.stuTab ? C.primary : C.text2, borderBottom: i === s.stuTab ? `3px solid ${C.primary}` : '3px solid transparent', marginBottom: -1 }}
          >
            {l}
          </div>
        ))}
      </div>

      {s.stuTab === 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: 20 }}>
          <Panel st={{ padding: 24 }}>
            <Overline st={{ marginBottom: 8 }}>Dane podstawowe</Overline>
            <KV k="Telefon" v="+48 601 552 918" />
            <KV k="Miejscowość" v="Kraków" />
            <KV k="Poziom edukacji" v="Liceum · klasa 3" />
            <KV k="Dołączył" v="3 września 2026" />
            <KV k="Konto w aplikacji" v={<Pill color={C.primary} label="Aktywne" h={24} fs={12} />} />
            <KV k="Lekcje (łącznie)" v="21" />
            <KV
              k="Prowadzący tutor"
              v={
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  Jan Kowalski
                  <span className="sys-hit" onClick={nope} style={{ display: 'flex', alignItems: 'center', gap: 3.2, color: C.primary, fontSize: 13 }}>
                    <I n="SwapHoriz" s={18} /> Zmień
                  </span>
                </div>
              }
            />
          </Panel>
          <div>
            <Panel st={{ padding: 24, marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Overline>Przedmioty i tutorzy</Overline>
                <Btn small variant="text" icon="Add">
                  Dodaj przedmiot
                </Btn>
              </div>
              {[
                ['Matematyka · Matura rozszerzona', 'Jan Kowalski · 150 zł · 60 min'],
                ['Fizyka · Liceum', 'Piotr Nowak · 150 zł · 60 min'],
              ].map(([s1, s2], i) => (
                <div key={s1} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9.6px 0', borderBottom: `1px solid ${al(C.divider, 0.7)}` }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 700 }}>{s1}</span>
                      {i === 0 && <Pill color={C.primary} label="główny" h={22} fs={11.5} />}
                    </div>
                    <div style={{ fontSize: 13, color: C.text2 }}>{s2}</div>
                  </div>
                  <span className="sys-hit" onClick={nope}>
                    <I n="Edit" s={19} c={C.text2} />
                  </span>
                  <span className="sys-hit" onClick={() => set({ subOn: s.subOn.map((v, j) => (j === i ? !v : v)) })}>
                    <I n={s.subOn[i] ? 'ToggleOn' : 'ToggleOff'} s={28} c={s.subOn[i] ? C.primary : C.disabled} />
                  </span>
                </div>
              ))}
            </Panel>
            <Panel st={{ padding: 24 }}>
              <Overline st={{ marginBottom: 9.6 }}>Notatki (widoczne tylko dla administracji)</Overline>
              <div style={{ border: `1px solid ${C.borderMedium}`, borderRadius: 12, padding: 12.8, fontSize: 14, color: C.text, lineHeight: 1.5 }}>
                Matura rozszerzona w maju. Mama prosi o raport po każdym miesiącu. Lepiej po 16:00.
              </div>
              <div style={{ fontSize: 12.5, color: C.primaryLight, marginTop: 6.4 }}>Zapisano ✓</div>
            </Panel>
          </div>
        </div>
      )}

      {s.stuTab === 1 && (
        <div>
          <Panel st={{ padding: 24, marginBottom: 20 }}>
            <Overline>Płatności i kredyty</Overline>
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 8, marginBottom: 16 }}>
              Saldo: <span style={{ color: C.primaryLight }}>{stu.credits} kredytów</span>
            </div>
            <Table
              rise
              rowH={52}
              cols={[
                { label: 'Data', w: '0.8fr' },
                { label: 'Typ', w: '1.1fr' },
                { label: 'Kredyty', w: '0.6fr' },
                { label: 'Kwota', w: '0.8fr' },
                { label: 'Saldo po', w: '0.6fr' },
                { label: 'Opis', w: '1.2fr' },
                { label: 'Źródło', w: '0.6fr' },
              ]}
              rows={STU_PAY.map((r) => [
                r[0],
                <Pill key="t" color={r[1] === 'Zakup kredytów' ? C.primary : C.text2} label={r[1]} h={24} fs={12} />,
                <div key="k" style={{ fontSize: 13.5, fontWeight: 700, color: r[2].startsWith('+') ? C.primaryLight : C.text }}>
                  {r[2]}
                </div>,
                r[3],
                r[4],
                <div key="o" style={{ fontSize: 13, color: C.text2 }}>
                  {r[5]}
                </div>,
                <Pill key="z" color={r[6] === 'Stripe' ? '#8A84FF' : C.text2} label={r[6]} h={22} fs={11.5} />,
              ])}
            />
          </Panel>
          <Panel st={{ padding: 24 }}>
            <Overline st={{ marginBottom: 9.6 }}>Lekcje i feedbacki</Overline>
            {STU_LESSONS.map(([d, l, k, st]) => (
              <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: `1px solid ${al(C.divider, 0.7)}` }}>
                <div style={{ fontSize: 14, fontWeight: 700, minWidth: 230 }}>{d}</div>
                <div style={{ fontSize: 13.5, color: C.text2, minWidth: 170 }}>{l}</div>
                <Pill color={C.primary} label={k} h={22} fs={11.5} />
                <Pill color={st === 'Potwierdzona' ? C.primary : C.text2} label={st} h={24} fs={12} />
                <div style={{ flex: 1 }} />
                <Btn small variant="text" icon="EventRepeat">
                  Przełóż
                </Btn>
                <span className="sys-hit" onClick={nope}>
                  <I n="ExpandMore" c={C.text2} />
                </span>
              </div>
            ))}
          </Panel>
        </div>
      )}

      {s.stuTab > 1 && (
        <Panel>
          <Missing inner label={STU_TABS[s.stuTab]} />
        </Panel>
      )}
    </div>
  )
}

/* ---------- Kalendarz prowadzącego (CalendarScreen) ---------- */

const DAYS = ['pon. 2.11', 'wt. 3.11', 'śr. 4.11', 'czw. 5.11', 'pt. 6.11', 'sob. 7.11', 'niedz. 8.11']
const DAYS_FULL = ['poniedziałek, 2 listopada 2026', 'wtorek, 3 listopada 2026', 'środa, 4 listopada 2026', 'czwartek, 5 listopada 2026', 'piątek, 6 listopada 2026', 'sobota, 7 listopada 2026', 'niedziela, 8 listopada 2026']
const TODAY = 1
const H0 = 12
const H1 = 20
const ROW = 84
const AXIS = 70
const COL = (1600 - 64 - 2 - 32 - AXIS) / 7
type Kind = 'confirmed' | 'recurring' | 'pending' | 'unpaid'
type Ev = { d: number; h: number; dur: number; name: string; kind: Kind; meet?: boolean; first?: boolean }
const EVENTS: Ev[] = [
  { d: 0, h: 15, dur: 1, name: 'Ola Piotrowska', kind: 'recurring', meet: true },
  { d: 0, h: 17, dur: 1, name: 'Kuba Malinowski', kind: 'confirmed', meet: true },
  { d: 1, h: 16, dur: 1, name: 'Hania Nowicka', kind: 'recurring', meet: true },
  { d: 1, h: 18, dur: 1, name: 'Igor Sadowski', kind: 'unpaid' },
  { d: 2, h: 16.5, dur: 1, name: 'Wiktor Bąk', kind: 'confirmed', meet: true },
  { d: 3, h: 15, dur: 1, name: 'Ola Piotrowska', kind: 'recurring', meet: true },
  { d: 3, h: 17, dur: 1, name: 'Maja Krawczyk', kind: 'pending' },
  { d: 4, h: 13, dur: 1, name: 'Kuba Malinowski', kind: 'confirmed', meet: true },
  { d: 4, h: 14.5, dur: 1, name: 'Hania Nowicka', kind: 'recurring', meet: true },
  // Nowa lekcja z filmu: wpada w środę 14:00.
  { d: 2, h: 14, dur: 1, name: 'Zosia Wiśniewska', kind: 'confirmed', meet: true, first: true },
]
export const NEW_EV = EVENTS.length - 1
const AVAIL: Array<[number, number, number]> = [
  [0, 14, 19],
  [1, 15, 20],
  [2, 13, 18],
  [3, 14, 20],
  [4, 12, 16],
  [5, 12, 15],
]
const evStyle = (k: Kind): St =>
  k === 'confirmed'
    ? { background: C.info, borderLeft: `4px solid ${C.infoDark}`, color: '#fff' }
    : k === 'recurring'
      ? { background: C.primaryDark, borderLeft: `4px solid ${C.primaryDark}`, color: '#fff' }
      : k === 'pending'
        ? { background: '#FCD34D', borderLeft: `4px solid ${C.warning}`, color: '#1A1300' }
        : { background: al(C.info, 0.12), border: `2px dashed ${C.info}`, color: C.infoDark }
const hm = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`
const evTime = (e: Ev) => `${hm(e.h)}–${hm(e.h + e.dur)}`

function Calendar() {
  const { s, set, still } = useSys()
  const nope = () => set({ toast: NOPE })
  const open = s.ev !== null
  const shown = React.useRef<Ev>(EVENTS[NEW_EV])
  if (s.ev !== null) shown.current = EVENTS[s.ev]
  const E = shown.current
  return (
    <>
      <div style={{ padding: '20px 32px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 19, fontWeight: 600 }}>Kalendarz Rezerwacji</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Pill color={C.primary} icon="EventNote" label={`${s.evIn ? 13 : 12} rezerwacji`} />
            <Pill color={C.primary} label="18 slotów dostępności" />
          </div>
        </div>
        <div style={{ background: C.paper, borderRadius: 12, boxShadow: '0 1px 4px rgba(26,46,26,0.06)', padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 6.4 }}>
              {['‹', '›', 'Dziś'].map((l) => (
                <div key={l} className="sys-hit" onClick={() => set({ toast: 'W podglądzie jest tydzień 2 – 8 listopada.' })} style={{ border: `1px solid ${C.divider}`, borderRadius: 8, padding: '4.8px 12.8px', fontSize: 14, fontWeight: 600 }}>
                  {l}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>2 – 8 lis 2026</div>
            <div style={{ display: 'flex', border: `1px solid ${C.divider}`, borderRadius: 8, overflow: 'hidden' }}>
              <div className="sys-hit" onClick={nope} style={{ padding: '4.8px 14.4px', fontSize: 14, fontWeight: 600 }}>
                Miesiąc
              </div>
              <div style={{ padding: '4.8px 14.4px', fontSize: 14, fontWeight: 600, background: C.primary, color: '#fff' }}>Tydzień</div>
            </div>
          </div>
          <div style={{ position: 'relative', height: 44 + (H1 - H0) * ROW, border: `1.5px solid ${al(C.text, 0.15)}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: AXIS, height: '100%', background: al(C.primary, 0.03) }} />
            {DAYS.map((d, i) => (
              <React.Fragment key={d}>
                <div style={{ position: 'absolute', left: AXIS + i * COL, top: 0, width: COL, height: '100%', background: i === TODAY ? al(C.primary, 0.06) : 'transparent', borderLeft: `1px solid ${al(C.text, 0.1)}` }} />
                <div
                  style={{
                    position: 'absolute',
                    left: AXIS + i * COL,
                    top: 0,
                    width: COL,
                    height: 44,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    background: al(C.primary, i === TODAY ? 0.14 : 0.06),
                    borderBottom: i === TODAY ? `2px solid ${C.primary}` : `2px solid ${al(C.primary, 0.15)}`,
                    color: i === TODAY ? C.primary : C.text,
                  }}
                >
                  {d}
                </div>
              </React.Fragment>
            ))}
            {Array.from({ length: H1 - H0 }).map((_, i) => (
              <React.Fragment key={i}>
                <div style={{ position: 'absolute', left: AXIS, right: 0, top: 44 + i * ROW, borderTop: `1.5px solid ${al(C.text, 0.12)}` }} />
                <div style={{ position: 'absolute', left: AXIS, right: 0, top: 44 + i * ROW + ROW / 2, borderTop: `1px solid ${al(C.text, 0.05)}` }} />
                <div style={{ position: 'absolute', left: 0, width: AXIS - 10, textAlign: 'right', top: 44 + i * ROW + 4, fontSize: 11.5, fontWeight: 600, color: C.text2 }}>{`${H0 + i}:00`}</div>
              </React.Fragment>
            ))}
            {AVAIL.map(([d, a, b]) => (
              <div key={d} style={{ position: 'absolute', left: AXIS + d * COL + 2, top: 44 + (a - H0) * ROW, width: COL - 4, height: (b - a) * ROW, background: 'rgba(76,175,80,.15)', borderLeft: '4px solid #66BB6A' }} />
            ))}
            {EVENTS.map((e, i) => {
              if (i === NEW_EV && !s.evIn) return null
              return (
                <div
                  key={i}
                  className={`sys-hit${i === NEW_EV && !still ? ' sys-drop' : ''}`}
                  onClick={() => set({ ev: i, ring: null })}
                  style={{ position: 'absolute', left: AXIS + e.d * COL + 4, top: 44 + (e.h - H0) * ROW + 2, width: COL - 10, height: e.dur * ROW - 5, borderRadius: 8, padding: '5.6px 8.8px', overflow: 'hidden', zIndex: i === NEW_EV ? 5 : 1, ...evStyle(e.kind) }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{evTime(e)}</span>
                    {e.meet && <I n="VideoCall" s={14} st={{ marginLeft: 'auto', opacity: 0.9 }} />}
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, lineHeight: 1.3 }}>{e.name}</div>
                  {e.kind === 'unpaid' && <div style={{ fontSize: 11, fontWeight: 700, color: C.warningDark }}>nieopłacona</div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Szczegóły Rezerwacji (BookingDetailsDrawer) */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,26,11,0.3)', zIndex: 6, opacity: open ? 1 : 0, pointerEvents: 'none', transition: 'opacity .4s' }} />
      <div
        data-drawer
        style={{
          position: 'absolute',
          zIndex: 6,
          top: 0,
          right: 0,
          bottom: 0,
          width: 520,
          background: C.paper,
          boxShadow: '-12px 0 40px rgba(0,0,0,0.18)',
          transform: `translateX(${open ? 0 : 540}px)`,
          transition: 'transform .45s cubic-bezier(.22,1,.36,1)',
          padding: '28px 28px 0',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>Szczegóły Rezerwacji</div>
          <div className="sys-hit" onClick={() => set({ ev: null, ring: null })}>
            <I n="Close" c={C.text2} />
          </div>
        </div>
        {(
          [
            ['Person', 'Uczeń', E.name],
            ['MenuBook', 'Przedmiot', E.first ? 'Matematyka · matura 2027' : 'Matematyka'],
            ['Schedule', 'Termin', `${DAYS_FULL[E.d]} · ${evTime(E)}`],
          ] as string[][]
        ).map(([icon, k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '11.2px 0', borderBottom: `1px solid ${C.divider}` }}>
            <I n={icon} s={22} c={C.primary} st={{ marginTop: 1.6 }} />
            <div>
              <div style={{ fontSize: 12, color: C.text2 }}>{k}</div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{v}</div>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {E.kind === 'unpaid' ? (
            <Pill color={C.warningDark} label="Nieopłacona" variant="soft" h={28} />
          ) : E.kind === 'pending' ? (
            <Pill color={C.warningDark} label="Czeka na potwierdzenie" variant="soft" h={28} />
          ) : (
            <Pill color={C.primary} icon="CheckCircle" label="Opłacona" variant="soft" h={28} />
          )}
          {E.first && <Pill color={C.info} label="Pierwsza lekcja" variant="soft" h={28} />}
          {E.kind === 'recurring' && <Pill color={C.info} label="Stała lekcja" variant="soft" h={28} />}
        </div>
        {E.meet ? (
          <>
            <div
              className="sys-hit"
              onClick={() => set({ toast: 'W podglądzie spotkanie się nie otwiera.' })}
              style={{ marginTop: 28, height: 56, borderRadius: 12, background: C.primary, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontWeight: 600, fontSize: 16, ...ring(s.ring === 'meet' && s.ev === NEW_EV) }}
            >
              <I n="VideoCall" s={24} /> Dołącz do spotkania Google Meet
            </div>
            <div style={{ fontSize: 12.5, color: C.text2, marginTop: 12, textAlign: 'center' }}>Link wysłany uczniowi i rodzicowi w potwierdzeniu.</div>
          </>
        ) : (
          <div style={{ fontSize: 13.5, color: C.text2, marginTop: 28 }}>
            {E.kind === 'unpaid' ? 'Link do spotkania pojawi się po opłaceniu lekcji.' : 'Link do spotkania pojawi się po potwierdzeniu lekcji.'}
          </div>
        )}
      </div>
    </>
  )
}

/* ---------- scena ---------- */

/** Czy na ekranie jest plansza „nie ma w podglądzie” (SystemWindow wyśrodkowuje wtedy widok na telefonie). */
export const isMissing = (s: Sys) =>
  s.role === 'tutor'
    ? s.tnav !== 0
    : s.nav === 4
      ? s.crmTab === 2 || s.crmTab === 3
      : s.nav === 1
        ? s.tutTab !== 1 && s.tutTab !== 2
        : s.nav === 0 && s.student !== null
          ? s.stuTab > 1
          : moreMissing(s)

/** Komunikat u dołu ekranu (toast z filmu). Rysowany nad sceną, żeby na telefonie był zawsze w kadrze. */
export function SysToast({ text, k }: { text: string | null; k: number }) {
  const last = React.useRef('')
  if (text) last.current = text
  return (
    <div
      className="sys"
      aria-live="polite"
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 36 * k,
        zIndex: 20,
        transform: `translate(-50%, ${text ? 0 : 30}px) scale(${k})`,
        transformOrigin: 'center bottom',
        opacity: text ? 1 : 0,
        transition: 'transform .3s cubic-bezier(.22,1,.36,1), opacity .3s',
        pointerEvents: 'none',
        background: '#2E333C',
        color: '#fff',
        borderRadius: 12,
        padding: '11.2px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 14,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        boxShadow: '0 8px 32px rgba(0,0,0,.5)',
      }}
    >
      {/podgląd/i.test(last.current) ? <I n="VisibilityOff" s={20} c={MUTED} /> : <I n="CheckCircle" s={20} c="#34D399" />} {last.current}
    </div>
  )
}

export default function SystemApp({ s, set, scale, still }: Ctx) {
  const admin = s.role === 'admin'
  const active = admin ? s.nav : s.tnav
  let body: React.ReactNode
  if (!admin) body = s.tnav === 0 ? <Calendar /> : <Missing label={TUTOR_TABS[s.tnav][0]} icon={TUTOR_TABS[s.tnav][1]} />
  else if (s.nav === 0) body = s.student === null ? <StudentsList /> : <Student />
  else if (s.nav === 1) body = <Tutors />
  else if (s.nav === 2) body = <Lessons />
  else if (s.nav === 3) body = <Setters />
  else if (s.nav === 4) body = <Crm />
  else if (s.nav === 5) body = <Classrooms />
  else if (s.nav === 6) body = <Tresci />
  else if (s.nav === 7) body = <Analytics />
  else body = <Marketing />

  return (
    <SysCtx.Provider value={{ s, set, scale, still }}>
      <div
        className="sys"
        // Kliknięcie poza otwartą szufladą zamyka ją i od razu trafia w element pod spodem (zakładkę, wiersz, lekcję).
        onClickCapture={(e) => {
          if ((s.drawer || s.ev !== null || s.lek !== null || s.trial || s.kurs !== null) && !(e.target as HTMLElement).closest('[data-drawer]'))
            set({ drawer: null, ev: null, lek: null, trial: null, kurs: null, ring: null })
        }}
        style={{ position: 'absolute', left: 0, top: 0, width: 1600, height: 1000, background: C.bg, overflow: 'hidden', ...(ZOOM ? { zoom: scale } : { transform: `scale(${scale})`, transformOrigin: '0 0' }) }}
      >
        {/* Bez zakładek w środku: po ekranach prowadzi tylko pasek skrótów nad oknem (decyzja właściciela 27.11.2026). */}
        <AppNav
          tabs={[]}
          active={active}
          initials={admin ? 'ŁS' : 'JK'}
          bell={admin ? 3 : 1}
          onTab={(i) => set(admin ? { nav: i, drawer: null, ring: null, student: null, lek: null, trial: null, kurs: null, review: false, aiDlg: false, adView: null, adStop: null } : { tnav: i, ev: null, ring: null })}
        />
        <div key={`${s.role}-${active}-${s.run}-${s.student === null}`}>{body}</div>
      </div>
    </SysCtx.Provider>
  )
}
