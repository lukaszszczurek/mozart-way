import * as React from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal, SectionHead, nb } from './primitives'

/*
  Na bazie 21st.dev „Comparison Section” (mohammadshehadeh / Hirael, id 26826, MIT) w wersji z LANDING_HUB:
  dwa panele, stary sposób przygaszony, nowy z ptaszkami, na telefonie przełącznik.
  Z viktor.com („Same task. Different result.”): lewy panel kremowy, prawy na fioletowym gradiencie.
  Prawa strona to funkcje systemu pokazane w filmie demo i fakty o Sigma Study z brand.json.
*/
const ROWS: { area: string; before: string; after: string }[] = [
  {
    area: 'Zapisy',
    before: 'Ustalasz termin przez telefon albo wiadomości.',
    after: 'Rodzic sam wybiera termin i od razu płaci.',
  },
  {
    area: 'Zgłoszenia',
    before: 'Odpisujesz na każde zgłoszenie ręcznie.',
    after: 'Odpowiedź wychodzi w kilka minut, a osoba od zapisów dostaje powiadomienie.',
  },
  {
    area: 'Płatności',
    before: 'Sprawdzasz przelewy i przypominasz o wpłatach.',
    after: 'Przypomnienie przychodzi, zanim skończą się opłacone zajęcia.',
  },
  {
    area: 'Zmiany terminów',
    before: 'Szukasz wolnego terminu i piszesz do obu stron.',
    after: 'Uczeń sam przekłada zajęcia na wolny termin prowadzącego.',
  },
  {
    area: 'Przypomnienia',
    before: 'O zajęciach przypominasz ręcznie albo wcale.',
    after: 'SMS, e-mail i powiadomienie z aplikacji szkoły wychodzą same.',
  },
]

function Panel({ kind, className }: { kind: 'before' | 'after'; className?: string }) {
  const before = kind === 'before'
  return (
    <div
      className={cn(
        'rounded-[32px] p-6 sm:p-10',
        before ? 'bg-[var(--cream)]' : 'panel-indigo text-white',
        className,
      )}
    >
      <h3 className={cn('display text-2xl tracking-[-0.02em]', before && 'text-[var(--muted)]')}>
        {before ? 'Dziś robisz to Ty' : 'Robi to system'}
      </h3>
      <ul className="mt-8 flex flex-col gap-6">
        {ROWS.map((r) => (
          <li key={r.area} className="grid grid-cols-[1.5rem_1fr] gap-3.5">
            {before ? (
              <Minus aria-hidden className="mt-1 size-5 text-[var(--muted)]/60" />
            ) : (
              <span className="mt-1 flex size-5 items-center justify-center rounded-full bg-white">
                <Check aria-hidden className="size-3 text-[var(--violet-deep)]" strokeWidth={3.5} />
              </span>
            )}
            <div>
              <p className={cn('text-[0.8125rem] font-medium', before ? 'text-[var(--muted)]' : 'text-white/75')}>{r.area}</p>
              <p className={cn('mt-1 text-[1.0625rem] leading-snug', before ? 'text-[var(--ink)]/75' : 'text-white')}>
                {nb(before ? r.before : r.after)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Compare() {
  const [side, setSide] = React.useState<'before' | 'after'>('after')
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <Reveal>
          <SectionHead
            pill="Efekt"
            title={
              <>
                Bieżące obowiązki <span className="grad-text">przejmuje system.</span>
              </>
            }
            lead="Pięć rzeczy, które dziś zabierają Ci czas, i co dzieje się z nimi po wdrożeniu."
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Porównanie"
          className="mx-auto mt-10 flex w-fit rounded-full bg-[var(--cream)] p-1 md:hidden"
        >
          {(['before', 'after'] as const).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={side === k}
              onClick={() => setSide(k)}
              className={cn(
                'rounded-full px-5 py-2.5 text-[0.9375rem] font-medium transition-colors',
                side === k ? 'bg-[var(--ink)] text-white' : 'text-[var(--muted)]',
              )}
            >
              {k === 'before' ? 'Dziś' : 'Z systemem'}
            </button>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-6 grid gap-5 md:mt-14 md:grid-cols-2">
          <Panel kind="before" className={cn(side === 'after' && 'max-md:hidden')} />
          <Panel kind="after" className={cn(side === 'before' && 'max-md:hidden')} />
        </Reveal>
      </div>
    </section>
  )
}
