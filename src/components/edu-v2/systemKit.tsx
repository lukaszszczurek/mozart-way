import * as React from 'react'
import { ICONS } from './systemIcons'
import { BOOK_HREF } from './primitives'

/*
  Działający podgląd systemu w pierwszym ekranie (prośba właściciela 26.11.2026: „żeby to było przeklikiwalne,
  we wszystko mogę kliknąć, jak w sauna.ai lub viktor.com”).
  Ekrany są przepisane 1:1 z komponentów filmu demo (exe\video\system-demo\src\ui: kit, CrmScreen, TasksScreen,
  PayoutsScreen, TutorQueueScreen, AnalyticsScreen, StudentCardScreen, CalendarScreen): te same wymiary, kolory,
  teksty i dane przykładowe. Scena ma stałe 1600×1000 px i jest skalowana przez SystemWindow.
  Dopisane ponad film (nie ma na to wzoru w filmie, więc trzymam się tego samego wyglądu):
  - karta zgłoszenia i szczegóły rezerwacji otwierają się dla każdego wiersza i każdej lekcji, nie tylko dla jednej;
  - zakładki bez ekranu w filmie pokazują krótką planszę z przyciskiem rozmowy zamiast zmyślonego ekranu;
  - pozostałe kontrolki odpowiadają krótkim komunikatem u dołu.
  Elementy w scenie nie są w kolejności klawisza Tab; z klawiatury działają cztery zakładki nad oknem.
*/

export const C = {
  primary: '#10B981',
  primaryLight: '#34D399',
  primaryDark: '#047857',
  warning: '#F59E0B',
  warningDark: '#FBBF24',
  error: '#F87171',
  info: '#60A5FA',
  infoDark: '#93C5FD',
  bg: '#16191F',
  paper: '#1E2228',
  text: '#F5F7FA',
  text2: '#BAC1CC',
  divider: '#323843',
  borderMedium: '#454C58',
  disabled: '#6B7280',
}
export const LINE = '#323843'
export const MUTED = '#BAC1CC'
export const al = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}
export const NOPE = 'Ta opcja nie jest częścią podglądu.'
/** `zoom` skaluje scenę razem z układem tekstu, więc litery są ostre jak w aplikacji; `transform` zostaje dla starych przeglądarek. */
export const ZOOM = typeof CSS !== 'undefined' && CSS.supports('zoom', '0.5')
export type St = React.CSSProperties

export type Sys = {
  role: 'admin' | 'tutor'
  nav: number
  tnav: number
  run: number
  toast: string | null
  ring: 'welcome' | 'meet' | 'profit' | 'call' | 'report' | 'verdict' | null
  crmTab: number
  leadIn: boolean
  drawer: string | null
  tick: boolean
  checked: string[]
  sms: string[]
  fGone: string[]
  taskOpen: string | null
  tGone: string[]
  tutTab: number
  paid: boolean[]
  order: number[]
  qDirty: boolean
  qSaved: boolean
  mode: number
  months: 1 | 3 | 6 | 12
  stuTab: number
  subOn: boolean[]
  evIn: boolean
  ev: number | null
  // Lekcje
  lekTab: number
  lekDone: string[]
  lekRange: number
  lek: number | null
  // Seterzy i rozmowy (AI)
  setTab: number
  setOn: boolean[]
  access: 'pending' | 'ok' | 'no'
  callOpen: string | null
  callStage: 'pending' | 'ready'
  analysis: 'none' | 'pending' | 'done'
  review: boolean
  // Pierwsze lekcje (AI)
  trial: string | null
  trialStage: 'processing' | 'ready'
  reportSent: boolean
  // Marketing (AI)
  mktTab: number
  metaView: number
  agentQ: number | null
  agentStage: 'idle' | 'thinking' | 'done'
  /** Kreacja otwarta w podglądzie, kreacja czekająca na potwierdzenie zatrzymania, kreacje zatrzymane, wskaźnik w Porównaniach. */
  adView: number | null
  adStop: number | null
  adOff: number[]
  cmp: number
  // Uczniowie, kursy, treści
  stuView: number
  student: number | null
  kurs: number | null
  kursTab: number
  trTab: number
  msg: number
  sentRange: number
  /** Ile dzisiejszych wiadomości widać w „Wysłane” (scena „Przypomnienia” dokłada je po jednej). */
  sentIn: number
  aiDlg: boolean
  aiLeft: number[]
}
export const SYS_INIT: Sys = {
  role: 'admin',
  nav: 4,
  tnav: 0,
  run: 0,
  toast: null,
  ring: 'welcome',
  crmTab: 0,
  leadIn: true,
  drawer: 'Katarzyna Wiśniewska',
  tick: true,
  checked: [],
  sms: [],
  fGone: [],
  taskOpen: null,
  tGone: [],
  tutTab: 1,
  paid: [true, true, true, true, true, false, false],
  order: [0, 1, 2, 3, 4],
  qDirty: false,
  qSaved: false,
  mode: 0,
  months: 3,
  stuTab: 0,
  subOn: [true, true],
  evIn: true,
  ev: null,
  lekTab: 0,
  lekDone: [],
  lekRange: 1,
  lek: null,
  setTab: 2,
  setOn: [true, true, false],
  access: 'pending',
  callOpen: 'c1',
  callStage: 'ready',
  analysis: 'none',
  review: false,
  trial: null,
  trialStage: 'ready',
  reportSent: false,
  mktTab: 2,
  metaView: 0,
  agentQ: null,
  agentStage: 'idle',
  adView: null,
  adStop: null,
  adOff: [],
  cmp: 0,
  stuView: 0,
  student: null,
  kurs: null,
  kursTab: 0,
  trTab: 0,
  msg: 0,
  sentRange: 1,
  sentIn: 99,
  aiDlg: false,
  aiLeft: [0, 1],
}
export type SetSys = (p: Partial<Sys> | ((s: Sys) => Partial<Sys>)) => void

export type Ctx = { s: Sys; set: SetSys; scale: number; still: boolean }
export const SysCtx = React.createContext<Ctx>(null as unknown as Ctx)
export const useSys = () => React.useContext(SysCtx)

/* ---------- klocki z kit.tsx ---------- */

export function I({ n, s = 24, c, st }: { n: string; s?: number; c?: string; st?: St }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={s}
      height={s}
      fill="currentColor"
      aria-hidden
      style={{ color: c, flexShrink: 0, display: 'block', ...st }}
      dangerouslySetInnerHTML={{ __html: ICONS[n] }}
    />
  )
}

export function Pill({
  color,
  label,
  icon,
  variant = 'outlined',
  h = 26,
  fs = 12.5,
  st,
}: {
  color: string
  label: React.ReactNode
  icon?: string
  variant?: 'filled' | 'outlined' | 'soft'
  h?: number
  fs?: number
  st?: St
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        height: h,
        padding: '0 8.8px',
        borderRadius: h / 2,
        fontSize: fs,
        fontWeight: 700,
        whiteSpace: 'nowrap',
        color: variant === 'filled' ? '#fff' : color,
        background: variant === 'filled' ? color : al(color, 0.12),
        border: `1px solid ${variant === 'filled' ? color : al(color, 0.32)}`,
        ...st,
      }}
    >
      {icon && <I n={icon} s={fs + 3} />}
      {label}
    </div>
  )
}

export function Btn({
  children,
  variant = 'contained',
  icon,
  small,
  st,
  on,
}: {
  children: React.ReactNode
  variant?: 'contained' | 'outlined' | 'text'
  icon?: string
  small?: boolean
  st?: St
  on?: () => void
}) {
  const { set } = useSys()
  const v: St =
    variant === 'contained'
      ? { background: C.primary, color: '#04150E' }
      : variant === 'outlined'
        ? { border: `1.5px solid ${C.borderMedium}`, color: C.text, background: C.paper }
        : { color: C.primary }
  return (
    <div
      className="sys-hit"
      onClick={(e) => {
        e.stopPropagation()
        if (on) on()
        else set({ toast: NOPE })
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6.4,
        padding: small ? '0 16px' : '0 28px',
        height: small ? 36 : 46,
        borderRadius: 12,
        fontWeight: 600,
        fontSize: small ? 13 : 14.5,
        whiteSpace: 'nowrap',
        ...v,
        ...st,
      }}
    >
      {icon && <I n={icon} s={small ? 18 : 20} />}
      {children}
    </div>
  )
}

export function Overline({ children, st }: { children: React.ReactNode; st?: St }) {
  return (
    <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.primary, ...st }}>
      {children}
    </div>
  )
}

export function Panel({ children, st }: { children: React.ReactNode; st?: St }) {
  return <div style={{ background: C.paper, border: '1px solid #323843', borderRadius: 20, ...st }}>{children}</div>
}

export type Col = { label: string; w: string; align?: 'left' | 'right' | 'center' }
export function Table({
  cols,
  rows,
  rowH = 60,
  rowSt,
  rise,
}: {
  cols: Col[]
  rows: React.ReactNode[][]
  rowH?: number
  rowSt?: (i: number) => St
  rise?: boolean
}) {
  const { still } = useSys()
  const tpl = cols.map((c) => c.w).join(' ')
  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: tpl,
          background: '#272B33',
          borderRadius: 12,
          padding: '0 16px',
          height: 46,
          alignItems: 'center',
          fontWeight: 700,
          fontSize: 13,
          color: MUTED,
        }}
      >
        {cols.map((c) => (
          <div key={c.label} style={{ textAlign: c.align ?? 'left', paddingRight: 8 }}>
            {c.label}
          </div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className={rise && !still ? 'sys-rise' : undefined}
          style={{
            display: 'grid',
            gridTemplateColumns: tpl,
            padding: '0 16px',
            minHeight: rowH,
            alignItems: 'center',
            borderBottom: '1px solid #2C313A',
            fontSize: 14,
            animationDelay: `${0.1 + i * 0.07}s`,
            transition: 'background-color .3s',
            ...(rowSt?.(i) ?? {}),
          }}
        >
          {r.map((cell, j) => (
            <div key={j} style={{ textAlign: cols[j].align ?? 'left', paddingRight: 8 }}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function NameAvatar({ name, size = 36 }: { name: string; size?: number }) {
  const ini = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#353B46',
        color: '#E5E7EB',
        border: '1px solid #454C58',
        display: 'grid',
        placeItems: 'center',
        fontSize: size * 0.38,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {ini}
    </div>
  )
}

/** Liczba, która dolicza się do wartości (jak Count w filmie). */
export function Count({ to, dec = 0, suffix = '' }: { to: number; dec?: number; suffix?: string }) {
  const { still } = useSys()
  const [v, setV] = React.useState(still ? to : 0)
  const cur = React.useRef(still ? to : 0)
  React.useEffect(() => {
    if (still) {
      setV(to)
      return
    }
    const a = cur.current
    const t0 = performance.now()
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 900)
      const x = a + (to - a) * (1 - Math.pow(1 - p, 3))
      cur.current = x
      setV(x)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to, still])
  const shown = dec ? v : Math.round(v)
  return (
    <>
      {shown.toLocaleString('pl-PL', { minimumFractionDigits: dec, maximumFractionDigits: dec })}
      {suffix}
    </>
  )
}

/** Zielone kółko z ptaszkiem (Check z filmu, bez pierścieni). */
export function Tick({ size = 32 }: { size?: number }) {
  const { still } = useSys()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={still ? undefined : 'sys-pop'} style={{ display: 'block' }}>
      <circle cx={50} cy={50} r={46} fill={C.primary} />
      <path d="M29 51.5 L44 65.5 L71.5 37.5" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CheckBox({ on, size = 24, onClick }: { on: boolean; size?: number; onClick: () => void }) {
  return (
    <div
      className="sys-hit"
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        display: 'grid',
        placeItems: 'center',
        background: on ? C.primary : 'transparent',
        border: on ? `2px solid ${C.primary}` : '2px solid #9AA3AF',
        transition: 'background-color .2s, border-color .2s',
      }}
    >
      {on && <I n="Check" s={size - 6} c="#fff" />}
    </div>
  )
}

/** Fioletowa obwódka z poświatą: pokazuje element, o którym mówi zdanie nad oknem (jak ramki w filmie). */
export const ring = (on: boolean): St => ({
  transition: 'box-shadow .35s',
  boxShadow: on ? '0 0 0 3px #8B5CF6, 0 0 0 7px rgba(139,92,246,.28), 0 0 30px rgba(139,92,246,.6)' : '0 0 0 0 rgba(139,92,246,0)',
})

/* ---------- górny pasek ---------- */

export type NavTab = [label: string, icon: string, badge?: number]
export const ADMIN_TABS: NavTab[] = [
  ['Uczniowie', 'School'],
  ['Tutorzy', 'CoPresent'],
  ['Lekcje', 'EventNote'],
  ['Seterzy', 'SupportAgent'],
  ['CRM', 'ContactPhone'],
  ['Kursy grupowe', 'Groups'],
  ['Treści', 'Drafts'],
  ['Analityka', 'Assessment'],
  ['Marketing', 'Campaign'],
]
export const TUTOR_TABS: NavTab[] = [
  ['Kalendarz', 'CalendarMonth'],
  ['Edytuj dostępność', 'EditCalendar'],
  ['Stałe lekcje', 'Repeat'],
  ['Czaty', 'Chat', 2],
  ['Archiwum', 'Archive'],
  ['Wynagrodzenie', 'Payment'],
  ['Uczniowie', 'People'],
  ['Strefa tutora', 'MenuBook'],
]

export function Badge({ n }: { n?: number }) {
  if (!n) return null
  return (
    <span
      style={{
        position: 'absolute',
        top: -7,
        right: -8,
        minWidth: 16,
        height: 16,
        padding: '0 4px',
        borderRadius: 8,
        background: C.error,
        color: '#fff',
        fontSize: 10,
        fontWeight: 600,
        display: 'grid',
        placeItems: 'center',
        lineHeight: 1,
      }}
    >
      {n}
    </span>
  )
}

export function AppNav({ tabs, active, initials, overflow, onTab }: { tabs: NavTab[]; active: number; initials: string; bell: number; overflow?: boolean; onTab: (i: number) => void }) {
  const { set } = useSys()
  const nope = () => set({ toast: NOPE })
  return (
    <div style={{ height: 68, padding: '0 24px', display: 'flex', alignItems: 'center', background: C.paper, borderBottom: `1px solid ${C.divider}`, gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9.6, marginRight: 24, minWidth: 210 }}>
        <img src="/v2/hero/sigma-mark.svg" alt="" style={{ height: 30, width: 'auto', maxWidth: 'none', display: 'block' }} draggable={false} />
        <img
          src="/v2/hero/sigma-text.svg"
          alt="Sigma Study"
          style={{ height: 30, width: 'auto', maxWidth: 'none', display: 'block', filter: 'invert(1)' }}
          draggable={false}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch', height: '100%', flex: 1, overflow: 'hidden' }}>
        {tabs.map(([label, icon, badge], i) => {
          const on = i === active
          return (
            <div
              key={label}
              className="sys-hit"
              onClick={() => onTab(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6.4,
                padding: '0 16px',
                position: 'relative',
                color: on ? C.primary : C.text2,
                fontWeight: 600,
                fontSize: 14.5,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ position: 'relative', display: 'block' }}>
                <I n={icon} s={19} />
                <Badge n={badge} />
              </span>
              {label}
              {on && <span style={{ position: 'absolute', left: 8, right: 8, bottom: 0, height: 3, borderRadius: '3px 3px 0 0', background: C.primary }} />}
            </div>
          )
        })}
        {overflow && (
          <div className="sys-hit" onClick={nope} style={{ display: 'flex', alignItems: 'center', color: C.text2 }}>
            <I n="ChevronRight" />
          </div>
        )}
      </div>
      <div
        style={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 700, background: C.primary, color: '#04150E', marginLeft: 8 }}
      >
        {initials}
      </div>
    </div>
  )
}

/** Plansza dla zakładki, której nie ma w podglądzie. */
export function Missing({ label, icon, inner }: { label: string; icon?: string; inner?: boolean }) {
  return (
    <div style={{ display: 'grid', placeItems: 'center', height: inner ? 440 : 820 }}>
      <div style={{ textAlign: 'center', maxWidth: 520 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: al(C.primary, 0.14), border: `1px solid ${al(C.primary, 0.4)}`, display: 'grid', placeItems: 'center', margin: '0 auto' }}>
          <I n={icon ?? 'VisibilityOff'} s={32} c={C.primary} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 20 }}>{label}</div>
        <div style={{ fontSize: 16, color: C.text2, marginTop: 8 }}>Tej zakładki nie ma w podglądzie. Pokażę ją na rozmowie.</div>
        <a
          href={BOOK_HREF}
          className="sys-hit"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            height: 46,
            padding: '0 28px',
            borderRadius: 12,
            marginTop: 24,
            background: C.primary,
            color: '#04150E',
            fontWeight: 600,
            fontSize: 14.5,
            textDecoration: 'none',
          }}
        >
          Umów darmową rozmowę
        </a>
      </div>
    </div>
  )
}

export function SubTabs({ items, active, onTab, gap = 4, st, only }: { items: Array<[string, string]>; active: number; onTab: (i: number) => void; gap?: number; st?: St; only?: number[] }) {
  // Pusta nazwa ikony = zakładka bez ikony. `only` zostawia zakładki, które mają ekran w podglądzie (numery się nie zmieniają).
  return (
    <div style={{ display: 'flex', gap, borderBottom: `1px solid ${C.divider}`, ...st }}>
      {items.map(([icon, label], i) => {
        if (only && !only.includes(i)) return null
        const on = i === active
        return (
          <div
            key={label}
            className="sys-hit"
            onClick={() => onTab(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6.4,
              padding: '10.4px 16px',
              fontSize: 14,
              fontWeight: 600,
              whiteSpace: 'nowrap',
              color: on ? C.primary : C.text2,
              borderBottom: on ? `3px solid ${C.primary}` : '3px solid transparent',
            }}
          >
            {icon && <I n={icon} s={17} />}
            {label}
          </div>
        )
      })}
    </div>
  )
}

export function FakeSelect({ label, value, w }: { label: string; value: string; w: number }) {
  const { set } = useSys()
  return (
    <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ border: `1px solid ${LINE}`, borderRadius: 12, padding: '4px 12px', width: w, position: 'relative', background: C.paper }}>
      <div style={{ fontSize: 10.5, color: MUTED, lineHeight: 1.3 }}>{label}</div>
      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{value}</div>
      <I n="KeyboardArrowDown" s={20} c={MUTED} st={{ position: 'absolute', right: 8, top: 12 }} />
    </div>
  )
}

export const zl = (n: number) => `${n.toLocaleString('pl-PL')} zł`
