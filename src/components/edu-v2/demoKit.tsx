import * as React from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from 'framer-motion'
import { Check as CheckIcon, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { nb } from './primitives'

/*
  Klocki okna w pierwszym ekranie (DemoWindow, demoScenes, demoScreens). Jasny styl okna z viktor.com
  (zmierzony 27.11.2026). Układ po trzech rundach uwag właściciela z tego samego dnia: ekran systemu jest główny,
  a AI pracuje w czacie z boku („rozmowa w formie czatu z boku”, „to nie wygląda jak mój system”, „za mało efektu”,
  „animacja AI, który myśli, coś analizuje, i wizualizacja efektu, klient kupuje efekt”).
*/
export const zl = (n: number) => `${n.toLocaleString('pl-PL')} zł`
export const SCHOOL = 'Twoja Szkoła'

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

/** Okrągły awatar z inicjałami. */
export function Ini({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full bg-[#ffe3d3] font-semibold text-[#7a3d1f]" style={{ width: size, height: size, fontSize: size * 0.39 }}>
      {initials(name)}
    </span>
  )
}

export function Dot({ on, delay = 0, size = 20 }: { on: boolean; delay?: number; size?: number }) {
  return (
    <span
      className={cn('flex shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200', on ? 'border-[#12a150] bg-[#12a150] text-white' : 'border-[#d9d5e3]')}
      style={{ width: size, height: size, transitionDelay: `${delay}ms` }}
    >
      {on && <CheckIcon aria-hidden className="demo-pop" strokeWidth={3.5} style={{ width: size * 0.6, height: size * 0.6, animationDelay: `${delay}ms` }} />}
    </span>
  )
}

export type Tone = 'ok' | 'warn' | 'bad' | 'off' | 'plain' | 'violet' | 'blue'
export function Tag({ tone, children, className }: { tone: Tone; children: React.ReactNode; className?: string }) {
  const c = {
    ok: 'bg-[#e4f6ea] text-[#0b7a3b]',
    warn: 'bg-[#fff0d9] text-[#96570a]',
    bad: 'bg-[#fde8e6] text-[#b3261e]',
    off: 'bg-[#eeedf1] text-[var(--muted)]',
    plain: 'bg-[var(--cream)] text-[var(--muted)]',
    violet: 'bg-[var(--violet-soft)] text-[var(--violet-deep)]',
    blue: 'bg-[#e6efff] text-[#1d4fd7]',
  }[tone]
  return <span className={cn('inline-block shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-semibold leading-none', c, className)}>{children}</span>
}

export function Btn({ children, primary, small, onClick }: { children: React.ReactNode; primary?: boolean; small?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'demo-btn inline-flex items-center gap-2 rounded-[10px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.96]',
        small ? 'h-9 px-3 text-[14px]' : 'h-10 px-4 text-[15px]',
        primary ? 'bg-[var(--ink)] text-white hover:bg-[#232a3d]' : 'border border-[#d6d2de] bg-white text-[var(--ink)] hover:bg-[var(--cream)]',
      )}
    >
      {children}
    </button>
  )
}

/** Przełącznik widoków (segmenty). */
export function Switch({ items, active, onPick }: { items: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="inline-flex rounded-[11px] bg-[var(--cream)] p-1">
      {items.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={i === active}
          onClick={() => onPick(i)}
          className={cn(
            'demo-btn h-8 rounded-[8px] px-3 text-[14px] font-semibold transition-[background-color,color,box-shadow] duration-200',
            i === active ? 'bg-white text-[var(--ink)] shadow-[0_1px_2px_rgba(11,15,26,0.08),0_0_0_1px_rgba(11,15,26,0.05)]' : 'text-[var(--muted)] hover:text-[var(--ink)]',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function Done({ children }: { children: React.ReactNode }) {
  return (
    <p className="demo-in flex items-center gap-2 text-[14px] font-medium text-[#0b7a3b]">
      <Dot on size={18} />
      {children}
    </p>
  )
}

/** Liczba, która dolicza się do nowej wartości. */
export function Num({ to }: { to: number }) {
  const reduce = !!useReducedMotion()
  const [v, setV] = React.useState(reduce ? to : 0)
  const cur = React.useRef(v)
  React.useEffect(() => {
    if (reduce) {
      cur.current = to
      setV(to)
      return
    }
    const from = cur.current
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 800)
      cur.current = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)))
      setV(cur.current)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, reduce])
  return <>{v.toLocaleString('pl-PL')}</>
}

/** Tekst pisany litera po literze. */
export function Typed({ text }: { text: string }) {
  const reduce = !!useReducedMotion()
  const [n, setN] = React.useState(reduce ? text.length : 0)
  React.useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => setN((k) => (k >= text.length ? k : k + 1)), 16)
    return () => window.clearInterval(t)
  }, [text, reduce])
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span aria-hidden className="demo-caret" />}
    </>
  )
}

export function Stat({ label, children, accent, className }: { label: string; children: React.ReactNode; accent?: boolean; className?: string }) {
  return (
    <div className={cn('demo-tile relative min-w-0 rounded-[12px] px-3.5 py-3', className)}>
      <p className="truncate text-[13px] leading-none text-[var(--muted)]">{label}</p>
      <p className={cn('demo-num mt-2.5 whitespace-nowrap text-[19px] leading-none sm:text-[21px]', accent && 'text-[var(--violet-deep)]')}>{children}</p>
    </div>
  )
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[14px] font-semibold leading-none text-[#3a3846]', className)}>{children}</p>
}

export function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onClick} className={cn('demo-btn relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 before:absolute before:-inset-2 before:content-[""]', on ? 'bg-[#12a150]' : 'bg-[#d3cfdc]')}>
      <span className={cn('absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-transform duration-200', on && 'translate-x-4')} />
    </button>
  )
}

/** Podkreślane zakładki ekranu systemu. */
export function Tabs({ items, active, onPick }: { items: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className="flex gap-1">
      {items.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={i === active}
          onClick={() => onPick(i)}
          className={cn('demo-btn relative h-9 whitespace-nowrap rounded-[8px] px-2 text-[14px] font-semibold transition-colors duration-150 sm:px-2.5 sm:text-[14px]', i === active ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]')}
        >
          {label}
          {i === active && <span aria-hidden className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[var(--violet)] sm:inset-x-2.5" />}
        </button>
      ))}
    </div>
  )
}

/** Nagłówek ekranu systemu: tytuł po lewej, znaczniki albo zakładki po prawej. */
export function ScreenHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-[52px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pt-3 sm:px-5">
      <p className="demo-num text-[21px] leading-none">{title}</p>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

/** Klasa podświetlenia elementu, nad którym AI właśnie pracuje („AI chodzi po ekranie”). */
export const fx = (focus: string | null, ...ids: string[]) => (focus !== null && ids.includes(focus) ? 'demo-focus' : '')

/* ───────── czat z AI ───────── */

export type AiState = { text: string; busy: boolean }
export const DemoCtx = React.createContext<{ slot: HTMLElement | null; setAi: (s: AiState) => void }>({ slot: null, setAi: () => {} })

/** Znak AI. Kiedy AI pracuje, obraca się wokół niego świecąca obwódka. */
export function AiMark({ busy, size = 32 }: { busy: boolean; size?: number }) {
  return (
    <span className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      {busy && <span aria-hidden className="demo-ring absolute -inset-[4px] rounded-[14px]" />}
      <span className="relative flex size-full items-center justify-center rounded-[10px] bg-[linear-gradient(135deg,#9b6dff,#6527d3)] text-white">
        <Sparkles aria-hidden className={cn(busy && 'demo-breathe')} style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={2} />
      </span>
    </span>
  )
}

/** Karta „przed i po”. Czasy „ręcznie” to szacunki autora strony, do zatwierdzenia przez właściciela. */
function BeforeAfter({ manual, before, after }: { manual: string[]; before: string; after: string }) {
  return (
    <div className="demo-in overflow-hidden rounded-[14px] shadow-[0_0_0_1px_rgba(11,15,26,0.08)]">
      <div className="bg-[var(--cream)] px-3.5 py-3">
        <p className="flex items-baseline justify-between gap-2">
          <span className="text-[14px] font-semibold text-[#3a3846]">Ręcznie</span>
          <span className="demo-num whitespace-nowrap text-[17px] text-[#4b4857]">{before}</span>
        </p>
        <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[14px] leading-[18px] text-[var(--muted)]">
          {manual.map((m, i) => (
            <span key={m} className="demo-strike" style={{ animationDelay: `${300 + i * 160}ms` }}>
              {m}
            </span>
          ))}
        </p>
      </div>
      <div className="flex items-center justify-between gap-2 bg-[#e9f8ee] px-3.5 py-3">
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[14px] font-semibold text-[#0b7a3b]">
          <Dot on size={18} delay={300 + manual.length * 160} />
          Z systemem
        </span>
        <span className="demo-num whitespace-nowrap text-[19px] text-[#0b7a3b]">{after}</span>
      </div>
    </div>
  )
}

export type ScriptProps = {
  step: number
  /** Zdarzenie, od którego zaczyna się scena. */
  event: { icon: React.ElementType; title: string; text: string; time: string }
  /** Kroki, które AI wypisuje i odhacza. */
  thinks: string[]
  summary: string
  manual: string[]
  before: string
  after: string
  /** Przyciski decyzji, pokazywane po karcie „przed i po”. */
  children?: React.ReactNode
}

/**
  Czat sceny. Kroki sceny: 1 zdarzenie, 2..K+1 kolejne kroki AI, K+2 zdanie podsumowania, K+3 „przed i po”,
  K+4 przyciski. Wstawia się przez portal do kolumny czatu w DemoWindow.
*/
export function Script({ step, event, thinks, summary, manual, before, after, children }: ScriptProps) {
  const { slot, setAi } = React.useContext(DemoCtx)
  const K = thinks.length
  const done = step >= K + 2
  const busy = step >= 2 && !done
  const text = step < 2 ? event.title : busy ? `${thinks[Math.min(step - 2, K - 1)]}…` : `Gotowe. Ręcznie ${before}, z systemem ${after}.`
  React.useEffect(() => setAi({ text, busy }), [text, busy, setAi])
  React.useEffect(() => {
    if (slot && slot.scrollHeight > slot.clientHeight) slot.scrollTo({ top: slot.scrollHeight, behavior: 'smooth' })
  }, [slot, step])
  if (!slot) return null
  return createPortal(
    <div className="flex flex-col gap-3.5 p-4">
      {step >= 1 && (
        <div className="demo-in rounded-[14px] rounded-tl-[4px] bg-[var(--cream)] px-3.5 py-3">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-[var(--muted)]">
            <event.icon aria-hidden className="size-3.5" strokeWidth={2.2} />
            <span className="min-w-0 flex-1 truncate">{event.title}</span>
            <span className="tabular-nums">{event.time}</span>
          </p>
          <p className="mt-1 text-[14px] leading-5">{nb(event.text)}</p>
        </div>
      )}
      {step >= 2 && (
        <div className="flex flex-col gap-2">
          {thinks.slice(0, step - 1).map((t, i) => {
            const ok = step > i + 2
            return (
              <p key={t} className={cn('demo-in flex items-start gap-2.5 text-[14px] leading-5 transition-colors duration-200', ok ? 'text-[var(--ink)]' : 'font-medium text-[var(--violet-deep)]')}>
                {ok ? <Dot on size={18} /> : <span aria-hidden className="demo-spin mt-px size-[18px] shrink-0 rounded-full border-2 border-[var(--violet)] border-t-transparent" />}
                <span className="min-w-0 flex-1">{nb(t)}</span>
              </p>
            )
          })}
        </div>
      )}
      {done && (
        <p className="text-[15px] font-medium leading-[22px]">
          <Typed text={nb(summary)} />
        </p>
      )}
      {step >= K + 3 && <BeforeAfter manual={manual} before={before} after={after} />}
      {step >= K + 4 && children && <div className="demo-in flex flex-wrap items-center gap-2">{children}</div>}
    </div>,
    slot,
  )
}

/** Chwile (ms) kroków sceny z K krokami AI; `actions` dodaje krok z przyciskami. */
export const timeline = (K: number, actions: boolean) => {
  const at = [450, ...Array.from({ length: K }, (_, i) => 1300 + i * 1000), 1300 + K * 1000, 3000 + K * 1000]
  return actions ? [...at, 3500 + K * 1000] : at
}
