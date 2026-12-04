import * as React from 'react'
import { Btn, C, FakeSelect, I, LINE, MUTED, Missing, NOPE, NameAvatar, Overline, Panel, Pill, SubTabs, al, ring, useSys, type St, type Sys } from './systemKit'

/*
  Ekrany, których nie było w filmie demo, przepisane z prawdziwej aplikacji (bookingApp, src\components\admin\...):
  Lekcje, Seterzy, CRM „Pierwsze lekcje”, Marketing, lista uczniów, Kursy grupowe, Treści.
  Etykiety, kolumny, przyciski i stany („Transkrypcja w toku…”, „Analizuję…”, „Przetwarzam zapis”,
  „Analizuję dane kampanii…”) są z kodu aplikacji. Funkcje AI to te, które aplikacja naprawdę ma:
  podsumowanie i analiza rozmowy setera (CallCard), zapis lekcji próbnej i raport dla rodzica
  (TrialAiFeedbackBlock), analityk kampanii (AgentVerdictsPanel), wiadomości z AI do akceptacji (FlowApprovalsDialog).
  Dane są przykładowe. Rozmowa i jej analiza pochodzą z nagrania testowego aplikacji
  (qa\scripts\record-setter-call-experience-demo.mts), kampanie z services\ai-agents\campaignAnalystDemo.ts.
  Uproszczenia względem aplikacji: analiza rozmowy otwiera się w oknie w scenie (w aplikacji na pełnym ekranie),
  „Zapytaj agenta” przełącza na widok „Agent” (w aplikacji otwiera szufladę), a w nowych tekstach nie ma półpauz i emoji.
*/

/* ---------- drobne klocki ---------- */

/** Wykonuje `fn` po `ms`, gdy `on` jest prawdą (kroki „AI pracuje”). Bez animacji: od razu. */
function useAfter(on: boolean, ms: number, fn: () => void) {
  const { still } = useSys()
  const f = React.useRef(fn)
  f.current = fn
  React.useEffect(() => {
    if (!on) return
    const t = window.setTimeout(() => f.current(), still ? 0 : ms)
    return () => window.clearTimeout(t)
  }, [on, ms, still])
}

/** Tekst pisany litera po literze (wynik pracy AI). */
function Typed({ text, cps = 80 }: { text: string; cps?: number }) {
  const { still } = useSys()
  const [n, setN] = React.useState(still ? text.length : 0)
  React.useEffect(() => {
    if (still) {
      setN(text.length)
      return
    }
    setN(0)
    const t0 = performance.now()
    let raf = 0
    const step = (t: number) => {
      const k = Math.min(text.length, Math.floor(((t - t0) / 1000) * cps))
      setN(k)
      if (k < text.length) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text, cps, still])
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="sys-caret" />}
    </>
  )
}

function Spinner({ size = 14, c = C.text2 }: { size?: number; c?: string }) {
  return <span className="sys-spin" style={{ width: size, height: size, borderRadius: '50%', border: `2px solid ${al(c, 0.25)}`, borderTopColor: c, display: 'inline-block', flexShrink: 0 }} />
}

/** Szare linie, które „oddychają”, gdy AI jeszcze pracuje. */
function Shimmer({ widths }: { widths: number[] }) {
  return (
    <div style={{ display: 'grid', gap: 9, marginTop: 10 }}>
      {widths.map((w, i) => (
        <div key={i} className="sys-shimmer" style={{ height: 11, width: `${w}%`, borderRadius: 6 }} />
      ))}
    </div>
  )
}

/** Chip w stylu MUI size="small". */
function Chip({ label, color = C.text2, filled, icon, st }: { label: React.ReactNode; color?: string; filled?: boolean; icon?: string; st?: St }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        height: 24,
        padding: '0 9px',
        borderRadius: 12,
        fontSize: 12.5,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        background: filled ? color : 'transparent',
        color: filled ? '#0B1210' : color,
        border: `1px solid ${filled ? color : al(color, 0.5)}`,
        ...st,
      }}
    >
      {icon && <I n={icon} s={14} />}
      {label}
    </span>
  )
}

/** Przełącznik segmentowy (ToggleButtonGroup). */
function Toggle({ items, active, onPick }: { items: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div style={{ display: 'inline-flex', border: `1px solid ${C.divider}`, borderRadius: 10, overflow: 'hidden', fontSize: 13, fontWeight: 600 }}>
      {items.map((l, i) => (
        <div
          key={l}
          className="sys-hit"
          onClick={() => onPick(i)}
          style={{ padding: '7.2px 12.8px', whiteSpace: 'nowrap', background: i === active ? al(C.primary, 0.1) : 'transparent', color: i === active ? C.primary : C.text2, borderRight: i < items.length - 1 ? `1px solid ${C.divider}` : 'none' }}
        >
          {l}
        </div>
      ))}
    </div>
  )
}

/** Pole z etykietą w ramce (TextField outlined), tylko do odczytu. */
function Field({ label, value, st, rows }: { label: string; value: React.ReactNode; st?: St; rows?: number }) {
  const { set } = useSys()
  return (
    <div className="sys-hit" onClick={() => set({ toast: 'W podglądzie pola są tylko do odczytu.' })} style={{ position: 'relative', border: `1px solid ${C.borderMedium}`, borderRadius: 12, padding: '14px 14px 12px', minHeight: rows ? rows * 21 + 26 : undefined, ...st }}>
      <span style={{ position: 'absolute', left: 10, top: -8, padding: '0 5px', background: C.paper, fontSize: 11, color: C.text2 }}>{label}</span>
      <div style={{ fontSize: 14, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{value}</div>
    </div>
  )
}

function Alert({ tone, children, action }: { tone: 'info' | 'warning'; children: React.ReactNode; action?: React.ReactNode }) {
  const c = tone === 'info' ? C.info : C.warningDark
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, background: al(c, 0.1), color: c, fontSize: 13.5 }}>
      <I n={tone === 'info' ? 'Info' : 'Warning'} s={20} />
      <div style={{ flex: 1, color: C.text }}>{children}</div>
      {action}
    </div>
  )
}

/** Wiersze tabeli, w które da się kliknąć. */
function Grid({ cols, head, rows, rowH = 60 }: { cols: string; head: string[]; rows: Array<{ k: string; cells: React.ReactNode[]; on?: () => void }>; rowH?: number }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: cols, background: '#272B33', borderRadius: 12, padding: '0 16px', height: 46, alignItems: 'center', fontWeight: 700, fontSize: 13, color: MUTED }}>
        {head.map((h, i) => (
          <div key={i} style={{ paddingRight: 8 }}>
            {h}
          </div>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.k} className={r.on ? 'sys-row' : undefined} onClick={r.on} style={{ display: 'grid', gridTemplateColumns: cols, padding: '0 16px', minHeight: rowH, alignItems: 'center', borderBottom: '1px solid #2C313A', fontSize: 14 }}>
          {r.cells.map((c, j) => (
            <div key={j} style={{ paddingRight: 8 }}>
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Szuflada z prawej (jak karta leada). Kliknięcie poza nią zamyka ją w SystemApp. */
function Drawer({ open, width = 540, z = 6, children }: { open: boolean; width?: number; z?: number; children: React.ReactNode }) {
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.32)', zIndex: z, opacity: open ? 1 : 0, pointerEvents: 'none', transition: 'opacity .4s' }} />
      <div
        data-drawer
        style={{ position: 'absolute', zIndex: z, top: 0, right: 0, bottom: 0, width, background: C.paper, boxShadow: '-12px 0 40px rgba(0,0,0,0.18)', transform: `translateX(${open ? 0 : width + 20}px)`, transition: 'transform .45s cubic-bezier(.22,1,.36,1)', padding: '28px 28px 0', overflow: 'hidden' }}
      >
        {children}
      </div>
    </>
  )
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: '24px 32px 0' }}>
      <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Panel Administratora</div>
      <Panel st={{ padding: 24 }}>{children}</Panel>
    </div>
  )
}

const Close = ({ on }: { on: () => void }) => (
  <div className="sys-hit" onClick={on}>
    <I n="Close" s={26} c={C.text2} />
  </div>
)

/* ---------- Lekcje (AdminLessonsTab) ---------- */

type Up = { time: string; student: string; tutor: string; type: string; unpaid?: boolean; day: string }
const UPCOMING: Array<{ day: string; rows: Up[] }> = [
  {
    day: 'wtorek, 3 listopada',
    rows: [
      { time: '16:00–17:00', student: 'Hania Nowicka', tutor: 'Jan Kowalski', type: 'Stała', day: 'wtorek, 3 listopada 2026' },
      { time: '18:00–19:00', student: 'Igor Sadowski', tutor: 'Piotr Nowak', type: 'Jednorazowa', unpaid: true, day: 'wtorek, 3 listopada 2026' },
    ],
  },
  {
    day: 'środa, 4 listopada',
    rows: [
      { time: '14:00–15:00', student: 'Zosia Wiśniewska', tutor: 'Jan Kowalski', type: 'Próbna', day: 'środa, 4 listopada 2026' },
      { time: '16:30–17:30', student: 'Wiktor Bąk', tutor: 'Magdalena Kowalczyk', type: 'Jednorazowa', day: 'środa, 4 listopada 2026' },
    ],
  },
  {
    day: 'czwartek, 5 listopada',
    rows: [
      { time: '15:00–16:00', student: 'Ola Piotrowska', tutor: 'Jan Kowalski', type: 'Stała', day: 'czwartek, 5 listopada 2026' },
      { time: '17:00–18:00', student: 'Maja Krawczyk', tutor: 'Jan Kowalski', type: 'Przełożona', day: 'czwartek, 5 listopada 2026' },
    ],
  },
]
const UP_FLAT = UPCOMING.flatMap((d) => d.rows)

const REVIEW = [
  {
    id: 'r1',
    name: 'Filip Wróbel',
    type: 'Stała',
    when: 'poniedziałek, 2 listopada 2026, 17:00 · 60 min · Piotr Nowak',
    reason: 'Google Meet: nikt nie wszedł na link',
    report: 'Tutor zgłosił, że uczeń nie przyszedł: „Czekałem 15 minut, bez odpowiedzi.”',
  },
  { id: 'r2', name: 'Lena Jabłońska', type: 'Jednorazowa', when: 'piątek, 30 października 2026, 16:00 · 60 min · Jan Kowalski', reason: 'Google Meet: na lekcji była tylko jedna osoba', report: '' },
]

const HISTORY: string[][] = [
  ['pon., 2.11, 17:00', 'Jan Kowalski', 'Kuba Malinowski', 'Jednorazowa', '60 min', 'Odbyła się'],
  ['pon., 2.11, 15:00', 'Jan Kowalski', 'Ola Piotrowska', 'Stała', '60 min', 'Odbyła się'],
  ['pt., 30.10, 16:00', 'Jan Kowalski', 'Lena Jabłońska', 'Jednorazowa', '60 min', 'Niezweryfikowana'],
  ['czw., 29.10, 17:00', 'Jan Kowalski', 'Maja Krawczyk', 'Pierwsza', '60 min', 'Odbyła się'],
  ['czw., 29.10, 15:00', 'Piotr Nowak', 'Filip Wróbel', 'Stała', '60 min', 'Odwołana'],
  ['śr., 28.10, 16:00', 'Magdalena Kowalczyk', 'Wiktor Bąk', 'Jednorazowa', '60 min', 'Odbyła się'],
]
const STATUS: Record<string, [string, string]> = {
  'Odbyła się': [C.primary, 'CheckCircle'],
  Odwołana: [C.error, 'Close'],
  Nadchodzi: [C.info, 'Schedule'],
  Niezweryfikowana: [C.warningDark, 'Warning'],
}
const TYPE_C: Record<string, string> = { Pierwsza: C.info, Stała: C.primary, Jednorazowa: C.text2, Próbna: C.info, Przełożona: C.warningDark }

export function Lessons() {
  const { s, set } = useSys()
  const left = REVIEW.filter((r) => !s.lekDone.includes(r.id))
  const f = [0.25, 1, 3, 1][s.lekRange]
  const L = s.lek !== null ? UP_FLAT[s.lek] : null
  const shown = React.useRef<Up>(UP_FLAT[0])
  if (L) shown.current = L
  const E = shown.current
  const decide = (id: string, name: string, what: string) => set({ lekDone: [...s.lekDone, id], toast: `Zapisano: ${name}, ${what}` })
  return (
    <>
      <Page>
        <SubTabs
          items={[
            ['Today', 'Nadchodzące'],
            ['Warning', `Do wyjaśnienia (${left.length})`],
            ['AccessTime', 'Historia'],
          ]}
          active={s.lekTab}
          onTab={(i) => set({ lekTab: i, lek: null })}
          st={{ marginBottom: 20 }}
        />
        {s.lekTab === 0 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              <FakeSelect label="Tutor" value="Wszyscy tutorzy" w={220} />
              <span style={{ fontSize: 13.5, color: C.text2 }}>Dziś i najbliższe 7 dni · {UP_FLAT.length} lekcji</span>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {UPCOMING.map((d) => (
                <div key={d.day} style={{ border: `1px solid ${C.divider}`, borderRadius: 14, padding: '14px 16px 6px' }}>
                  <Overline>{d.day}</Overline>
                  {d.rows.map((r) => (
                    <div key={r.student} className="sys-row" onClick={() => set({ lek: UP_FLAT.indexOf(r) })} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '11px 8px', borderTop: `1px solid ${al(C.divider, 0.6)}`, marginTop: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, width: 110, fontVariantNumeric: 'tabular-nums' }}>{r.time}</span>
                      <span style={{ width: 300 }}>
                        <span style={{ fontSize: 14.5, fontWeight: 700 }}>{r.student}</span>
                        <span style={{ fontSize: 12.5, color: C.text2, marginLeft: 10 }}>{r.tutor}</span>
                      </span>
                      <Chip label={r.type} color={TYPE_C[r.type]} />
                      {r.unpaid && <Chip label="Nieopłacona" color={C.warningDark} filled />}
                      <span style={{ flex: 1 }} />
                      <I n="ChevronRight" c={C.text2} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
        {s.lekTab === 1 && (
          <div>
            <div style={{ fontSize: 13.5, color: C.text2, marginBottom: 16, maxWidth: 980 }}>
              Lekcje z ostatnich 60 dni, których Google Meet nie potwierdził. Dopóki ich nie rozstrzygniesz, nie liczą się do wypłaty tutora i nie zdejmują kredytu ucznia.
            </div>
            {left.length === 0 && (
              <div style={{ textAlign: 'center', padding: '70px 0' }}>
                <I n="CheckCircle" s={44} c={C.primary} st={{ margin: '0 auto' }} />
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 12 }}>Wszystko wyjaśnione</div>
                <div style={{ fontSize: 14, color: C.text2, marginTop: 4 }}>Nie ma lekcji czekających na decyzję.</div>
              </div>
            )}
            <div style={{ display: 'grid', gap: 14 }}>
              {left.map((r) => (
                <div key={r.id} style={{ border: `1px solid ${C.divider}`, borderLeft: `3px solid ${C.warning}`, borderRadius: 14, padding: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 16, fontWeight: 700 }}>{r.name}</span>
                    <Chip label={r.type} color={TYPE_C[r.type]} />
                  </div>
                  <div style={{ fontSize: 13.5, color: C.text2, marginTop: 4 }}>{r.when}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.warningDark, marginTop: 6 }}>{r.reason}</div>
                  {r.report && (
                    <div style={{ marginTop: 12 }}>
                      <Alert tone="info">{r.report}</Alert>
                    </div>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                    <Btn small st={{ background: C.warning, color: '#1A1300' }} on={() => decide(r.id, r.name, 'uczeń nie przyszedł, lekcja przepada')}>
                      Uczeń nie przyszedł, lekcja przepada
                    </Btn>
                    <Btn small variant="outlined" st={{ borderColor: al(C.error, 0.6), color: C.error }} on={() => decide(r.id, r.name, 'uczeń nie przyszedł')}>
                      Uczeń nie przyszedł
                    </Btn>
                    <Btn small variant="outlined" st={{ borderColor: al(C.error, 0.6), color: C.error }} on={() => decide(r.id, r.name, 'tutor nie przyszedł')}>
                      Tutor nie przyszedł
                    </Btn>
                    <Btn small variant="outlined" on={() => decide(r.id, r.name, 'lekcja odwołana')}>
                      Odwołaj
                    </Btn>
                    <Btn small variant="outlined" st={{ borderColor: al(C.primary, 0.6), color: C.primary }} on={() => decide(r.id, r.name, 'lekcja się odbyła')}>
                      Odbyła się
                    </Btn>
                    <Btn small variant="text">
                      Szczegóły
                    </Btn>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {s.lekTab === 2 && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: C.text2 }}>Zakres</span>
              <Toggle items={['7 dni', '30 dni', '90 dni', 'Własny']} active={s.lekRange} onPick={(i) => (i === 3 ? set({ toast: NOPE }) : set({ lekRange: i }))} />
              <FakeSelect label="Tutor" value="Wszyscy tutorzy" w={220} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
              {[
                ['Lekcje łącznie', Math.round(324 * f), `Pierwsze ${Math.round(12 * f)} · Stałe ${Math.round(248 * f)} · Jednorazowe ${Math.round(64 * f)}`, C.text],
                ['Lekcje stałe', Math.round(248 * f), `62 aktywne · ${Math.round(248 * f)} wystąpień · ${Math.round(14 * f)} odwołań · 5,6% odwołań`, C.primaryLight],
                ['Pierwsze lekcje przełożone', Math.round(2 * f), 'Rodzic sam wybrał nowy termin', C.text],
              ].map(([label, v, sub, c]) => (
                <div key={label as string} style={{ border: `1px solid ${C.divider}`, borderRadius: 16, padding: 20 }}>
                  <Overline st={{ color: C.text2 }}>{label}</Overline>
                  <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25, fontVariantNumeric: 'tabular-nums', color: c as string }}>{v}</div>
                  <div style={{ fontSize: 12.5, color: C.text2 }}>{sub}</div>
                </div>
              ))}
            </div>
            <Grid
              cols="1.1fr 1.2fr 1.2fr 0.9fr 0.6fr 1.3fr"
              head={['Termin', 'Tutor', 'Uczeń', 'Typ', 'Czas', 'Status']}
              rowH={52}
              rows={HISTORY.map((r) => ({
                k: r[0] + r[2],
                cells: [
                  r[0],
                  r[1],
                  <b key="u">{r[2]}</b>,
                  <Chip key="t" label={r[3]} color={TYPE_C[r[3]]} />,
                  r[4],
                  <span key="s" style={{ display: 'inline-flex', gap: 6 }}>
                    <Chip label={r[5]} color={STATUS[r[5]][0]} icon={STATUS[r[5]][1]} />
                    {r[5] === 'Odbyła się' && <Chip label="Meet" color={C.primary} icon="CheckCircle" />}
                  </span>,
                ],
              }))}
            />
          </div>
        )}
      </Page>

      <Drawer open={!!L} width={520}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>Szczegóły Rezerwacji</div>
          <Close on={() => set({ lek: null })} />
        </div>
        {[
          ['Person', 'Uczeń', E.student],
          ['CoPresent', 'Tutor', E.tutor],
          ['Schedule', 'Termin', `${E.day} · ${E.time}`],
        ].map(([icon, k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '11.2px 0', borderBottom: `1px solid ${C.divider}` }}>
            <I n={icon} s={22} c={C.primary} st={{ marginTop: 1.6 }} />
            <div>
              <div style={{ fontSize: 12, color: C.text2 }}>{k}</div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{v}</div>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {E.unpaid ? <Pill color={C.warningDark} label="Nieopłacona" variant="soft" h={28} /> : <Pill color={C.primary} icon="CheckCircle" label="Opłacona" variant="soft" h={28} />}
          <Pill color={C.info} label={E.type} variant="soft" h={28} />
        </div>
        {E.unpaid ? (
          <div style={{ fontSize: 13.5, color: C.text2, marginTop: 28 }}>Link do spotkania pojawi się po opłaceniu lekcji.</div>
        ) : (
          <div className="sys-hit" onClick={() => set({ toast: 'W podglądzie spotkanie się nie otwiera.' })} style={{ marginTop: 28, height: 56, borderRadius: 12, background: C.primary, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontWeight: 600, fontSize: 16 }}>
            <I n="VideoCall" s={24} /> Dołącz do spotkania Google Meet
          </div>
        )}
      </Drawer>
    </>
  )
}

/* ---------- Seterzy (AdminSettersTab) + rozmowy z AI (CallCard) ---------- */

const SETTERS: Array<[string, string, number, number, string, boolean]> = [
  ['Kasia Nowakowska', '+48 600 111 222', 30, 120, '14 próbnych · 5 umów', true],
  ['Marek Zając', '+48 600 333 444', 30, 100, '9 próbnych · 3 umowy', false],
  ['Ola Duda', '+48 600 555 666', 25, 100, '0 próbnych · 0 umów', false],
]

type Turn = { t: string; who: 'S' | 'K'; text: string; move?: [label: string, color: string, reason: string, better?: string]; tone?: string }
// Rozmowa i ocena z nagrania testowego aplikacji (record-setter-call-experience-demo.mts).
const TURNS: Turn[] = [
  { t: '00:00', who: 'S', text: 'Dzień dobry, mówi Kasia z Sigma Study, rozmowa jest nagrywana. Czy rozmawiam z panią Anną?', move: ['Książkowe', '#a88865', 'Standardowe otwarcie z informacją o nagrywaniu.'] },
  { t: '00:01', who: 'K', text: 'Tak, słucham.' },
  { t: '00:10', who: 'S', text: 'Pani Anno, zostawiła pani zgłoszenie w sprawie matematyki dla syna. Co teraz sprawia mu największy kłopot?', move: ['Genialne', '#1baca6', 'Imię i pytanie o konkretny problem otworzyło rodzica.'] },
  { t: '00:18', who: 'K', text: 'Funkcje, jest przerażony przed sprawdzianem.' },
  { t: '00:24', who: 'S', text: 'Rozumiem, to bardzo częste w siódmej klasie. Na lekcji tutor najpierw sprawdza, gdzie jest luka.', move: ['Doskonałe', '#98bc4b', 'Empatia i zapowiedź, jak wygląda lekcja.'] },
  { t: '00:33', who: 'K', text: 'Brzmi dobrze.' },
  {
    t: '00:36',
    who: 'S',
    text: 'To kosztuje tylko 150 zł, trzeba decydować dziś.',
    move: ['Blunder', '#ca3431', 'Presja „dziś” przed pokazaniem wartości wywołała obiekcję.', 'Na próbnej zobaczy pani, czy to pasuje synowi. Dopiero potem rozmawiamy o pakiecie.'],
  },
  { t: '00:41', who: 'K', text: 'Hmm, muszę to przemyśleć.', tone: 'sceptycznie' },
  { t: '00:45', who: 'S', text: 'Jasne. Proponuję lekcję próbną. Pasuje wtorek 17:00 czy środa 18:00?', move: ['Świetne', '#5c8bb0', 'Wybór dwóch terminów domknął próbną.'] },
  { t: '00:52', who: 'K', text: 'Środa 18:00.' },
]
const CALL_SUMMARY = 'Rodzic zainteresowany, syn ma problem z funkcjami. Umówiona lekcja próbna w środę 18:00.'
const STAGES_CALL: Array<[string, boolean, string]> = [
  ['Otwarcie', true, 'Przedstawienie i informacja o nagrywaniu.'],
  ['Rozpoznanie potrzeb', true, 'Trafione pytanie o problem.'],
  ['Prezentacja zajęć', false, 'Za krótko o zajęciach.'],
  ['Przejście do lekcji próbnej', true, 'Wybór terminu zamiast pytania tak albo nie.'],
]

function Player({ len }: { len: string }) {
  const { set } = useSys()
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10 }} onClick={(e) => e.stopPropagation()}>
      <div className="sys-hit" onClick={() => set({ toast: 'W podglądzie nagranie się nie odtwarza.' })} style={{ width: 30, height: 30, borderRadius: '50%', background: al(C.primary, 0.14), color: C.primary, display: 'grid', placeItems: 'center' }}>
        <I n="PlayArrow" s={20} />
      </div>
      <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#353B46' }} />
      <span style={{ fontSize: 12, color: C.text2, fontVariantNumeric: 'tabular-nums' }}>0:00 / {len}</span>
    </div>
  )
}

function CallCard({ id, when, len, phone, who, state, summary, tasks, live }: { id: string; when: string; len: string; phone: string; who: string; state: 'ready' | 'pending' | 'none'; summary?: string; tasks?: number; live?: boolean }) {
  const { s, set } = useSys()
  const open = s.callOpen === id
  const done = live && s.analysis === 'done'
  const chip = state === 'ready' ? (['Transkrypt', C.primary] as const) : state === 'pending' ? (['Transkrypcja w toku…', C.warningDark] as const) : (['Brak transkryptu', C.text2] as const)
  return (
    <div style={{ border: `1px solid ${C.divider}`, borderLeft: `3px solid ${state === 'ready' ? C.primary : C.divider}`, borderRadius: 12, overflow: 'hidden' }}>
      <div className="sys-row" onClick={() => set({ callOpen: open ? null : id })} style={{ padding: '12px 16px', display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <I n="Call" s={20} c={C.text2} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>
              {when} · {len} · {phone}
            </div>
            <div style={{ fontSize: 12, color: C.text2 }}>{who}</div>
          </div>
          {done && <Chip label="♟ 82%" color={C.info} filled st={ring(s.ring === 'call')} />}
          {state === 'ready' && !!tasks && <Chip label={`${tasks} zad.`} color={C.primary} filled />}
          <Chip label={chip[0]} color={chip[1]} filled={state !== 'none'} />
          <I n="ExpandMore" c={C.text2} st={{ transform: `rotate(${open ? 180 : 0}deg)`, transition: 'transform .25s' }} />
        </div>
        {state !== 'none' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 30 }}>
            <Player len={len} />
            {state === 'ready' &&
              live &&
              (s.analysis === 'done' ? (
                <Btn small on={() => set({ review: true })}>
                  ♟ Zobacz analizę
                </Btn>
              ) : s.analysis === 'pending' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 36, padding: '0 16px', borderRadius: 12, border: `1.5px solid ${C.divider}`, color: C.disabled, fontSize: 13, fontWeight: 600 }}>
                  <Spinner /> Analizuję…
                </span>
              ) : (
                <Btn small variant="outlined" on={() => set({ analysis: 'pending', callOpen: id })}>
                  ♟ Zamów analizę
                </Btn>
              ))}
          </div>
        )}
      </div>
      {open && (
        <div style={{ padding: '4px 16px 16px 46px', display: 'grid', gap: 12 }}>
          {state === 'pending' && (
            <div style={{ background: C.bg, borderRadius: 10, padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: C.text2 }}>
                <I n="AutoAwesome" s={15} c={C.primary} /> Transkrypcja robi się w tle, odśwież za chwilę.
              </div>
              <Shimmer widths={[92, 78, 55]} />
            </div>
          )}
          {state === 'none' && <div style={{ fontSize: 14, color: C.text2 }}>Tej rozmowy nie udało się przepisać. Nagranie zostaje jedynym zapisem.</div>}
          {state === 'ready' && summary && (
            <div style={{ background: C.bg, borderRadius: 10, padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: C.text2 }}>
                <I n="AutoAwesome" s={14} c={C.primary} /> Podsumowanie AI
              </div>
              <div style={{ fontSize: 14, marginTop: 4, minHeight: 21 }}>{live ? <Typed text={summary} /> : summary}</div>
            </div>
          )}
          {state === 'ready' && live && (
            <div className="sys-scroll" style={{ maxHeight: 330, overflowY: 'auto', display: 'grid', gap: 8, paddingRight: 8 }}>
              {TURNS.map((t, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: t.who === 'S' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '72%', background: t.who === 'S' ? al(C.primary, 0.14) : '#2A2F38', borderRadius: 12, padding: '8px 12px', fontSize: 13.5 }}>
                    <span style={{ fontSize: 11, color: C.text2, marginRight: 8 }}>
                      {t.t} · {t.who === 'S' ? 'Seter' : 'Klient'}
                    </span>
                    {t.text}
                  </div>
                  {done && t.move && (
                    <div className="sys-rise" style={{ maxWidth: '72%', marginTop: 4, fontSize: 12.5, textAlign: 'right' }}>
                      <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 8, background: t.move[1], color: '#fff', fontWeight: 700, marginRight: 6 }}>{t.move[0]}</span>
                      <span style={{ color: C.text2 }}>{t.move[2]}</span>
                      {t.move[3] && (
                        <div style={{ marginTop: 3 }}>
                          <b>Lepiej:</b> {t.move[3]}
                        </div>
                      )}
                    </div>
                  )}
                  {done && t.tone && <div className="sys-rise" style={{ marginTop: 4, fontSize: 12.5, color: C.text2 }}>Klient brzmi: {t.tone} (AI)</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Calls() {
  const { s, set } = useSys()
  // Kroki „AI pracuje”: transkrypcja kończy się sama, analiza po zamówieniu.
  useAfter(s.callStage === 'pending', 2000, () => set({ callStage: 'ready' }))
  useAfter(s.analysis === 'pending', 2200, () => set({ analysis: 'done', ring: 'call' }))
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <FakeSelect label="Seter" value="Wszyscy" w={200} />
        <span style={{ fontSize: 13.5, color: C.text2 }}>3 rozmowy</span>
        <span style={{ flex: 1 }} />
        <Btn small variant="outlined" icon="Refresh" on={() => set({ callStage: 'pending', analysis: 'none', callOpen: 'c1', ring: null })}>
          Odtwórz od nowa
        </Btn>
      </div>
      <div style={{ display: 'grid', gap: 10 }}>
        <CallCard id="c1" live when="03.11, 10:42" len="0:55" phone="+48 698 117 450" who="Kasia Nowakowska · Anna Lewandowska" state={s.callStage} summary={CALL_SUMMARY} tasks={1} />
        <CallCard id="c2" when="02.11, 16:05" len="0:40" phone="+48 601 220 914" who="Kasia Nowakowska · Tomasz Zieliński" state="ready" summary="Pierwszy kontakt. Rodzic prosi o telefon po 17:00." tasks={1} />
        <CallCard id="c3" when="02.11, 12:18" len="0:12" phone="+48 723 905 318" who="Marek Zając · Michał Kamiński" state="none" />
      </div>

      {/* Analiza rozmowy (GameReviewDialog), w aplikacji na pełnym ekranie */}
      {s.review && (
        <div data-drawer onClick={() => set({ review: false })} style={{ position: 'absolute', inset: 0, zIndex: 12, background: 'rgba(0,0,0,0.55)', display: 'grid', placeItems: 'center' }}>
          <div className="sys-rise" onClick={(e) => e.stopPropagation()} style={{ width: 860, background: C.paper, border: `1px solid ${C.divider}`, borderRadius: 20, padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>Analiza rozmowy</div>
              <Chip label="Pierwsza rozmowa" color={C.text2} />
              <span style={{ flex: 1 }} />
              <Close on={() => set({ review: false })} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 18 }}>
              <div style={{ width: 92, height: 92, borderRadius: '50%', border: `5px solid ${C.info}`, display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800 }}>82%</div>
              <div style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.35, flex: 1 }}>Świetne rozpoznanie potrzeb, ale presja ceny prawie położyła rozmowę.</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, marginTop: 22 }}>
              <div>
                <Overline st={{ marginBottom: 8 }}>Etapy rozmowy</Overline>
                {STAGES_CALL.map(([label, ok, note]) => (
                  <div key={label} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: `1px solid ${al(C.divider, 0.7)}` }}>
                    <I n={ok ? 'CheckCircle' : 'Warning'} s={20} c={ok ? C.primary : C.warningDark} />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
                      <div style={{ fontSize: 12.5, color: C.text2 }}>{note}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <Overline st={{ marginBottom: 8 }}>Kluczowe momenty</Overline>
                {[TURNS[2], TURNS[6]].map((t, i) => (
                  <div key={i} style={{ border: `1px solid ${C.divider}`, borderLeft: `3px solid ${t.move![1]}`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                    <div style={{ fontSize: 12, color: C.text2 }}>{i === 0 ? 'Najlepsze zagranie' : 'Najsłabsze zagranie'}</div>
                    <div style={{ fontSize: 13.5, marginTop: 4 }}>„{t.text}”</div>
                    <div style={{ fontSize: 12.5, marginTop: 6 }}>
                      <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 8, background: t.move![1], color: '#fff', fontWeight: 700, marginRight: 6 }}>{t.move![0]}</span>
                      <span style={{ color: C.text2 }}>{t.move![2]}</span>
                    </div>
                    {t.move![3] && (
                      <div style={{ fontSize: 12.5, marginTop: 6 }}>
                        <b>Lepiej:</b> {t.move![3]}
                        <div style={{ color: C.text2, marginTop: 3 }}>Wg skryptu: „Najpierw wartość, potem cena”</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const SET_TABS: Array<[string, string]> = [
  ['', 'Lista (3)'],
  ['', 'Dostęp (1)'],
  ['', 'Rozmowy'],
  ['', 'Sales managerowie (1)'],
  ['', 'Wglądy: na co reagują rodzice'],
  ['', 'Skrypt rozmów'],
]

export function Setters() {
  const { s, set } = useSys()
  return (
    <Page>
      <SubTabs items={SET_TABS} only={[0, 1, 2, 5]} active={s.setTab} onTab={(i) => set({ setTab: i, review: false })} st={{ marginBottom: 20 }} />
      {s.setTab === 0 && (
        <Grid
          cols="1.4fr 1.1fr 1fr 1fr 1.2fr 0.6fr 0.5fr 1.5fr"
          head={['Seter', 'Telefon (SMS)', 'Stawka: próbna (zł)', 'Stawka: umowa (zł)', 'Ten miesiąc', 'Aktywny', 'Telefon', 'Karta']}
          rows={SETTERS.map(([name, phone, a, b, month, sm], i) => ({
            k: name,
            cells: [
              <span key="n" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <NameAvatar name={name} size={34} />
                <b>{name}</b>
              </span>,
              phone,
              a,
              b,
              <span key="m" style={{ color: C.text2 }}>
                {month}
              </span>,
              <span key="s" className="sys-hit" onClick={() => set({ setOn: s.setOn.map((v, j) => (j === i ? !v : v)) })} style={{ display: 'inline-block' }}>
                <I n={s.setOn[i] ? 'ToggleOn' : 'ToggleOff'} s={34} c={s.setOn[i] ? C.primary : C.disabled} />
              </span>,
              <span key="p" className="sys-hit" onClick={() => set({ toast: 'W podglądzie telefon nie dzwoni.' })} style={{ display: 'inline-grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: al(C.primary, 0.1), color: C.primary }}>
                <I n="Phone" s={18} />
              </span>,
              <span key="k" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Btn small variant="text" icon="OpenInNew">
                  Otwórz
                </Btn>
                {sm && <Chip label="Sales manager" color={C.primary} />}
              </span>,
            ],
          }))}
        />
      )}
      {s.setTab === 1 && (
        <Grid
          cols="1.6fr 1fr 1fr 1.4fr"
          head={['Email', 'Status', 'Zgłoszenie', 'Akcje']}
          rows={[
            {
              k: 'a',
              cells: [
                'nowy.seter@gmail.com',
                s.access === 'pending' ? <Chip key="s" label="Oczekuje" color={C.warningDark} filled /> : s.access === 'ok' ? <Chip key="s" label="Zaakceptowany" color={C.primary} filled /> : <Chip key="s" label="Odrzucony" color={C.error} filled />,
                '02.11.2026',
                s.access === 'pending' ? (
                  <span key="b" style={{ display: 'flex', gap: 8 }}>
                    <Btn small on={() => set({ access: 'ok', toast: 'Seter zaakceptowany' })}>
                      Akceptuj
                    </Btn>
                    <Btn small variant="outlined" st={{ borderColor: al(C.error, 0.6), color: C.error }} on={() => set({ access: 'no' })}>
                      Odrzuć
                    </Btn>
                  </span>
                ) : (
                  ''
                ),
              ],
            },
          ]}
        />
      )}
      {s.setTab === 2 && <Calls />}
      {s.setTab === 5 && (
        <div style={{ display: 'grid', gap: 18, maxWidth: 1100 }}>
          <Field label="Pierwsza rozmowa" rows={5} value={'1. Przedstaw się i powiedz, że rozmowa jest nagrywana.\n2. Zapytaj o konkretny problem ucznia.\n3. Najpierw wartość, potem cena.\n4. Zaproponuj dwa terminy lekcji próbnej do wyboru.'} />
          <Field label="Rozmowa po lekcji próbnej" rows={4} value={'1. Zacznij od mocnych stron ucznia z zapisu lekcji.\n2. Powiedz, nad czym warto pracować.\n3. Zaproponuj pakiet i stały termin.'} />
          <div>
            <Btn icon="Save" on={() => set({ toast: 'Skrypt zapisany' })}>
              Zapisz skrypt
            </Btn>
          </div>
        </div>
      )}
      {(s.setTab === 3 || s.setTab === 4) && <Missing inner label={SET_TABS[s.setTab][1]} />}
    </Page>
  )
}

/* ---------- CRM → Pierwsze lekcje (FirstLessonsTab) + zapis lekcji z AI (TrialAiFeedbackBlock) ---------- */

const TRIALS = [
  { name: 'Maja Krawczyk', phone: '+48 602 118 204', tutor: 'Jan Kowalski', when: 'czw., 29.10, 17:00', done: true },
  { name: 'Tymon Górski', phone: '+48 507 300 912', tutor: 'Piotr Nowak', when: 'pon., 2.11, 16:00', done: true },
  { name: 'Zosia Wiśniewska', phone: '+48 512 384 207', tutor: 'Jan Kowalski', when: 'śr., 4.11, 14:00', done: false },
]
const TRIAL_AI: Array<[string, string]> = [
  ['Co przerabiali (wg zapisu)', 'Funkcja liniowa: wzór z dwóch punktów, miejsce zerowe, 6 zadań z arkusza.'],
  ['Mocne strony', 'Szybko liczy i dobrze czyta wykresy. Sama zauważa błędy rachunkowe.'],
  ['Słabe strony / nad czym pracować', 'Gubi się przy zadaniach tekstowych. Nie zapisuje kolejnych kroków.'],
  ['Ocena poziomu', 'Podstawa na poziomie około 60%. Do matury rozszerzonej potrzebna regularna praca.'],
  ['Podsumowanie', 'Pracowała chętnie i zadawała pytania. Przy jednej lekcji w tygodniu realny cel to 80% z podstawy.'],
  ['Jak rozmawiać z rodzicem', 'Zacząć od tego, że sama poprawia błędy. Zaproponować pakiet 8 lekcji i plan do próbnej matury w styczniu.'],
]

export function FirstLessons() {
  const { s, set } = useSys()
  const T = TRIALS.find((t) => t.name === s.trial) ?? null
  const shown = React.useRef(TRIALS[0])
  if (T) shown.current = T
  const E = shown.current
  useAfter(!!T && T.done && s.trialStage === 'processing', 2300, () => set({ trialStage: 'ready' }))
  const send = () => set({ reportSent: true, toast: 'Raport wysłany do rodzica' })
  return (
    <>
      <div style={{ paddingTop: 20 }}>
        <Grid
          cols="1.3fr 1fr 1.1fr 1.1fr 0.6fr 1.8fr 1.6fr"
          head={['Uczeń', 'Telefon', 'Tutor', 'Termin', 'Czas', 'Status', 'Akcje']}
          rowH={64}
          rows={TRIALS.map((t) => ({
            k: t.name,
            on: () => set({ trial: t.name, trialStage: t.done ? 'processing' : 'ready' }),
            cells: [
              <span key="n" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <NameAvatar name={t.name} size={36} />
                <b>{t.name}</b>
              </span>,
              <span key="p" style={{ color: C.text2 }}>
                {t.phone}
              </span>,
              t.tutor,
              t.when,
              '60 min',
              <span key="s" style={{ display: 'inline-flex', gap: 6 }}>
                {t.done ? <Chip label="Odbyła się" color={C.primary} icon="CheckCircle" /> : <Chip label="Nadchodzi" color={C.info} icon="Schedule" />}
                <Chip label={t.done ? 'Feedback AI' : 'AI: Bot zaplanowany'} color={t.done ? C.primary : C.text2} icon="AutoAwesome" />
              </span>,
              t.done ? (
                <span key="a" onClick={(e) => e.stopPropagation()}>
                  <Btn small variant="outlined" icon="Summarize" on={() => set({ trial: t.name, trialStage: 'ready' })}>
                    Raport dla rodzica
                  </Btn>
                </span>
              ) : (
                ''
              ),
            ],
          }))}
        />
      </div>

      <Drawer open={!!T} width={600}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.25 }}>{E.name}</div>
            <div style={{ fontSize: 14, color: C.text2, marginTop: 4 }}>
              Lekcja próbna: {E.when} · {E.tutor}
            </div>
          </div>
          <Close on={() => set({ trial: null })} />
        </div>
        <div style={{ background: C.bg, borderRadius: 20, padding: 18, marginTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <I n="AutoAwesome" s={16} c={C.primary} />
            <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: C.text2 }}>Zapis lekcji (bot Sigma Study)</span>
            <span style={{ flex: 1 }} />
            {!E.done ? (
              <Chip label="Bot zaplanowany" color={C.text2} />
            ) : s.trialStage === 'processing' ? (
              <Chip label="Przetwarzam zapis" color={C.warningDark} filled />
            ) : (
              <Chip label="Zapis gotowy" color={C.primary} filled />
            )}
          </div>
          {!E.done && <div style={{ fontSize: 14, color: C.text2, marginTop: 12 }}>Bot dołączy do lekcji i po jej zakończeniu przygotuje zapis.</div>}
          {E.done && s.trialStage === 'processing' && (
            <div style={{ marginTop: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.text2, marginTop: 10 }}>
                <Spinner /> AI czyta transkrypt lekcji…
              </div>
              <Shimmer widths={[95, 82, 90, 60, 86, 70]} />
            </div>
          )}
          {E.done && s.trialStage === 'ready' && (
            <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
              {TRIAL_AI.map(([k, v], i) => (
                <div key={k} className="sys-rise" style={{ animationDelay: `${i * 0.12}s` }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.text2 }}>{k}</div>
                  <div style={{ fontSize: 14 }}>{v}</div>
                </div>
              ))}
              <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ fontSize: 13, color: C.primary, fontWeight: 600 }}>
                Pokaż transkrypt (42 wypowiedzi)
              </div>
            </div>
          )}
        </div>
        {E.done && s.trialStage === 'ready' && (
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
            {s.reportSent ? (
              <Pill color={C.primary} icon="CheckCircle" label="Raport wysłany do rodzica" variant="soft" h={36} fs={14} />
            ) : (
              <Btn icon="Summarize" on={send} st={ring(s.ring === 'report')}>
                Wyślij raport do rodzica
              </Btn>
            )}
          </div>
        )}
      </Drawer>
    </>
  )
}

/* ---------- Marketing (AdminMarketingTab, MetaAdsPanel) + analityk kampanii (AI) ---------- */

const MKT_TABS: Array<[string, string]> = [
  ['Insights', 'Skuteczność'],
  ['Article', 'Landingi'],
  ['Facebook', 'Meta Ads'],
  ['', 'TikTok Ads'],
  ['', 'Google Ads'],
  ['Email', 'Newslettery'],
  ['', 'Zachowanie na stronie'],
  ['', 'Źródła i kampanie'],
]
const CONV: Array<[string, number, number, number]> = [
  ['Meta · Matura 2027', 38, 9, 4],
  ['Meta · Egzamin 8-klasisty', 26, 6, 3],
  ['Strona WWW', 17, 5, 1],
  ['Ręcznie', 7, 1, 1],
]

/*
  Reklamy. Grafiki to prawdziwe kreacje Sigma Study (D:\\BIZNES\\SIGMASTUDY\\exe\\branding\\Adsy\\higgsfield-2026-11-08), teksty pod nimi
  są złożone z napisów na tych grafikach. Liczby są przykładowe: to dane demonstracyjne analityka (campaignAnalystDemo.ts,
  kampania „Matura 2026”, 2 zestawy, 4 reklamy), przypisane do kreacji po kolei, a nie ich prawdziwe wyniki.
  Kolejność jak w galerii aplikacji: najpierw te, które przyprowadzają uczniów (od najtańszej próbnej).
*/
type Ad = { img: string; title: string; set: string; body: string; cta: string; spend: number; imp: number; clicks: number; leads: number; trials: number; enrolled: number }
const ADS: Ad[] = [
  { img: '/v2/hero/ads/szukamy-5-maturzystow.webp', title: 'Szukamy 5 maturzystów', set: 'Rdzeń 25-54 · rodzice', body: 'Rodzicu maturzysty, matematyka 1:1 online. Stały tutor, stała godzina. Umów się na konsultację.', cta: 'Zarezerwuj', spend: 2700, imp: 144000, clicks: 2760, leads: 26, trials: 18, enrolled: 6 },
  { img: '/v2/hero/ads/kolejna-jedynka.webp', title: 'Kolejna jedynka z matmy?', set: 'Wiek 18-24 · uczniowie', body: 'Nie zostajecie z tym sami. Stały tutor 1:1 o stałej godzinie. Umów się na konsultację.', cta: 'Dowiedz się więcej', spend: 1920, imp: 252000, clicks: 5280, leads: 14, trials: 4, enrolled: 1 },
  { img: '/v2/hero/ads/korepetytor-byl.webp', title: 'Korepetytor był. Efektu nie było?', set: 'Rdzeń 25-54 · rodzice', body: 'U nas jeden tutor na stałe. Matematyka 1:1 online, o stałej godzinie. Umów się na konsultację.', cta: 'Zarezerwuj', spend: 2280, imp: 186000, clicks: 4260, leads: 22, trials: 4, enrolled: 1 },
  { img: '/v2/hero/ads/rodzicu-nie-musisz.webp', title: 'Rodzicu, nie musisz tego rozumieć', set: 'Rdzeń 25-54 · rodzice', body: 'Od tego jest stały tutor. Umów konsultację i zobacz, jak pracujemy z uczniem.', cta: 'Zarezerwuj', spend: 210, imp: 9000, clicks: 150, leads: 2, trials: 0, enrolled: 0 },
]
const adName = (a: Ad) => `Statyk „${a.title}”`
const TOT = ADS.reduce((t, a) => ({ spend: t.spend + a.spend, imp: t.imp + a.imp, clicks: t.clicks + a.clicks, leads: t.leads + a.leads, trials: t.trials + a.trials, enrolled: t.enrolled + a.enrolled }), { spend: 0, imp: 0, clicks: 0, leads: 0, trials: 0, enrolled: 0 })
const per = (a: number, b: number) => (b > 0 ? Math.round(a / b) : null)
const zlOr = (n: number | null) => (n === null ? 'za wcześnie' : pln(n))
/** Liczba z odstępem co trzy cyfry. `toLocaleString` po polsku nie grupuje liczb czterocyfrowych, a aplikacja pokazuje „7 110 zł”. */
const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
const pln = (n: number) => `${num(n)}\u00A0zł`
/** Koszyk kreacji (CreativeGallery): ma odbyte płatne próbne albo jest za świeża na ocenę. */
const bucketOf = (a: Ad): [string, string] => (a.trials > 0 ? ['przyprowadza uczniów', C.primary] : ['za wcześnie', C.info])
/** Kolor kosztu próbnej względem średniej konta. */
const costTone = (a: Ad) => {
  const c = per(a.spend, a.trials)
  const avg = TOT.spend / TOT.trials
  return c === null ? C.text2 : c <= avg ? C.primaryLight : c > avg * 1.5 ? C.error : C.warningDark
}

/* Wydatek i leady dzień po dniu z ostatnich 60 dni. Rozkład dzienny jest przykładowy, sumy zgadzają się z kreacjami. */
const N_DAYS = 60
const noise = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453
  return x - Math.floor(x)
}
const DAILY = (() => {
  const raw = Array.from({ length: N_DAYS }, (_, i) => (115 + (i >= N_DAYS - 10 ? 21 : 0)) * (0.72 + 0.56 * noise(i)) * (i % 7 >= 5 ? 1.14 : 1))
  const k = TOT.spend / raw.reduce((a, b) => a + b, 0)
  const spend = raw.map((v) => Math.round(v * k))
  spend[N_DAYS - 1] += TOT.spend - spend.reduce((a, b) => a + b, 0)
  const w = spend.map((v, i) => v * Math.pow(noise(i + 77), 1.6))
  const ws = w.reduce((a, b) => a + b, 0)
  const exact = w.map((v) => (v / ws) * TOT.leads)
  const leads = exact.map(Math.floor)
  const rest = exact.map((v, i) => [v - Math.floor(v), i] as [number, number]).sort((a, b) => b[0] - a[0])
  for (let j = 0; j < TOT.leads - exact.reduce((a, v) => a + Math.floor(v), 0); j += 1) leads[rest[j][1]] += 1
  return { spend, leads }
})()
/** Data sprzed `back` dni, np. „28.09”. Okno kończy się na wczoraj, jak w synchronizacji z Meta. */
const dayLabel = (back: number) => {
  const d = new Date(Date.now() - back * 86_400_000)
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`
}
const weekly = (xs: number[]) => Array.from({ length: Math.ceil(xs.length / 7) }, (_, w) => xs.slice(w * 7, w * 7 + 7).reduce((a, b) => a + b, 0))

/** Grafika reklamy w proporcji kadru. Dla kadru innego niż 4:5 przycina się jak miniatura w aplikacji. */
function AdArt({ i, w, h, r = 10 }: { i: number; w: number; h: number; r?: number }) {
  return <img src={ADS[i].img} alt={ADS[i].title} draggable={false} style={{ width: w, height: h, maxWidth: 'none', borderRadius: r, objectFit: 'cover', objectPosition: '50% 30%', display: 'block', flexShrink: 0, background: C.bg }} />
}

/** Mały wykres trendu w kafelku (sumy tygodniowe). */
function Spark({ xs, c }: { xs: number[]; c: string }) {
  const W = 96
  const H = 30
  const max = Math.max(...xs, 1)
  const pts = xs.map((v, i) => [(i / (xs.length - 1)) * W, H - 3 - (v / max) * (H - 6)])
  const line = pts.map((p) => p.join(',')).join(' ')
  return (
    <svg width={W} height={H} style={{ display: 'block', overflow: 'visible' }}>
      <polygon points={`0,${H} ${line} ${W},${H}`} fill={al(c, 0.14)} />
      <polyline points={line} fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={3} fill={c} />
    </svg>
  )
}

const CARD: St = { border: `1px solid ${C.divider}`, borderRadius: 16, background: al('#FFFFFF', 0.015) }

/** Liczba odliczana od zera po wejściu na ekran, w zapisie `num`. */
function Up({ to, suffix = '' }: { to: number; suffix?: string }) {
  const { still } = useSys()
  const [v, setV] = React.useState(still ? to : 0)
  React.useEffect(() => {
    if (still) return
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 900)
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to, still])
  return (
    <>
      {num(v)}
      {suffix}
    </>
  )
}

/** Kafelek z liczbą: etykieta, wartość, dopisek i opcjonalny trend. */
function Kpi({ label, to, suffix = '', sub, accent, spark }: { label: string; to: number; suffix?: string; sub: string; accent?: boolean; spark?: number[] }) {
  return (
    <div style={{ ...CARD, padding: '14px 16px', position: 'relative', overflow: 'hidden', ...(accent ? { background: `linear-gradient(140deg, ${al(C.primary, 0.14)} 0%, ${al(C.primary, 0.02)} 70%)`, borderColor: al(C.primary, 0.35) } : null) }}>
      <div style={{ fontSize: 12, color: C.text2, whiteSpace: 'nowrap' }}>{label}</div>
      <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.25, color: accent ? C.primaryLight : C.text, fontVariantNumeric: 'tabular-nums' }}>
        <Up to={to} suffix={suffix} />
      </div>
      <div style={{ fontSize: 11.5, color: C.text2, whiteSpace: 'nowrap' }}>{sub}</div>
      {spark && (
        <div style={{ position: 'absolute', right: 12, top: 14 }}>
          <Spark xs={spark} c={C.primary} />
        </div>
      )}
    </div>
  )
}

/** „Wydatek dzień po dniu” (SpendTrendChart): słupki wydatku, linia leadów, dymek po najechaniu. */
function SpendChart() {
  const { still } = useSys()
  const [hov, setHov] = React.useState<number | null>(null)
  const W = 1000
  const H = 168
  const TOP = 200
  const LTOP = 4
  const slot = W / N_DAYS
  const bw = slot * 0.62
  const ly = (v: number) => H - (v / LTOP) * (H * 0.7) - 6
  const line = DAILY.leads.map((v, i) => `${i * slot + slot / 2},${ly(v)}`).join(' ')
  return (
    <div>
      <div style={{ display: 'flex' }}>
        <div style={{ width: 52, height: H, position: 'relative', flexShrink: 0 }}>
          {[0, 50, 100, 150, 200].map((v) => (
            <div key={v} style={{ position: 'absolute', right: 8, top: `${(1 - v / TOP) * 100}%`, transform: 'translateY(-50%)', fontSize: 11, color: C.text2, whiteSpace: 'nowrap' }}>
              {v} zł
            </div>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: 0, height: H, position: 'relative' }} onPointerLeave={() => setHov(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height: H, display: 'block', overflow: 'visible' }}>
            {[0, 50, 100, 150, 200].map((v) => (
              <line key={v} x1={0} x2={W} y1={H - (v / TOP) * H} y2={H - (v / TOP) * H} stroke={al(C.disabled, v === 0 ? 0.6 : 0.22)} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            ))}
            {DAILY.spend.map((v, i) => {
              const h = (v / TOP) * H
              return (
                <rect
                  key={i}
                  x={i * slot + (slot - bw) / 2}
                  y={H - h}
                  width={bw}
                  height={h}
                  rx={2}
                  fill={al(C.primary, hov === null ? 0.6 : hov === i ? 1 : 0.32)}
                  style={still ? undefined : { transformBox: 'fill-box', transformOrigin: '50% 100%', animation: `sys-grow-y .55s cubic-bezier(.22,1,.36,1) ${i * 9}ms both`, transition: 'fill .12s' }}
                />
              )
            })}
            <polyline points={line} fill="none" stroke={C.infoDark} strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={still ? undefined : { animation: 'sys-fade .5s ease .55s both' }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
            {DAILY.spend.map((_, i) => (
              <div key={i} style={{ flex: 1 }} onPointerEnter={() => setHov(i)} onPointerDown={() => setHov(i)} />
            ))}
          </div>
          {hov !== null && (
            <>
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${((hov + 0.5) / N_DAYS) * 100}%`, width: 1, background: al(C.text, 0.25), pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', left: `${((hov + 0.5) / N_DAYS) * 100}%`, top: ly(DAILY.leads[hov]) - 4, width: 8, height: 8, marginLeft: -4, borderRadius: '50%', background: C.infoDark, border: `2px solid ${C.paper}`, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: -6, left: `${((hov + 0.5) / N_DAYS) * 100}%`, transform: `translateX(${hov > N_DAYS - 12 ? 'calc(-100% - 12px)' : '12px'})`, background: '#0F1216', border: `1px solid ${C.borderMedium}`, borderRadius: 10, padding: '8px 12px', fontSize: 12.5, whiteSpace: 'nowrap', pointerEvents: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.4)', zIndex: 2 }}>
                <div style={{ fontWeight: 700, marginBottom: 2 }}>{dayLabel(N_DAYS - hov)}</div>
                <div style={{ color: C.text2 }}>
                  Wydatek: <b style={{ color: C.primaryLight }}>{pln(DAILY.spend[hov])}</b>
                </div>
                <div style={{ color: C.text2 }}>
                  Leady: <b style={{ color: C.infoDark }}>{DAILY.leads[hov]}</b>
                </div>
              </div>
            </>
          )}
        </div>
        <div style={{ width: 26, height: H, position: 'relative', flexShrink: 0 }}>
          {[0, 2, 4].map((v) => (
            <div key={v} style={{ position: 'absolute', left: 8, top: ly(v), transform: 'translateY(-50%)', fontSize: 11, color: C.infoDark }}>
              {v}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '8px 26px 0 52px', fontSize: 11.5, color: C.text2 }}>
        <span>{dayLabel(N_DAYS)}</span>
        <span style={{ flex: 1 }} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <i style={{ width: 11, height: 11, borderRadius: 3, background: al(C.primary, 0.6) }} /> Wydatek dzienny (lewa oś)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <i style={{ width: 11, height: 3, borderRadius: 2, background: C.infoDark }} /> Leady (prawa oś)
        </span>
        <span style={{ flex: 1 }} />
        <span>{dayLabel(1)}</span>
      </div>
    </div>
  )
}

/** „Drabina kosztów” (FunnelLadderChart): ile kosztuje jedna sztuka każdego szczebla i ile przechodzi dalej. Skala logarytmiczna. */
const LADDER: Array<[string, number, string]> = [
  ['Wyświetlenia', TOT.imp, `${(TOT.spend / (TOT.imp / 1000)).toFixed(2).replace('.', ',')} zł / 1000`],
  ['Kliknięcia', TOT.clicks, `${(TOT.spend / TOT.clicks).toFixed(2).replace('.', ',')} zł`],
  ['Leady', TOT.leads, pln(Math.round(TOT.spend / TOT.leads))],
  ['Odbyte płatne próbne', TOT.trials, pln(Math.round(TOT.spend / TOT.trials))],
  ['Zapisani uczniowie', TOT.enrolled, pln(Math.round(TOT.spend / TOT.enrolled))],
]
function Ladder() {
  const { still } = useSys()
  const max = Math.log10(TOT.imp + 1)
  const pct = (a: number, b: number) => {
    const p = (a / b) * 100
    return `${p < 10 ? p.toFixed(1).replace('.', ',') : Math.round(p)}%`
  }
  return (
    <div style={{ display: 'grid', gap: 11 }}>
      {LADDER.map(([label, n, cost], i) => (
        <div key={label}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 13.5, marginBottom: 5 }}>
            <span style={{ fontWeight: 600 }}>{label}</span>
            {i > 0 && <span style={{ fontSize: 11.5, color: C.text2, marginLeft: 8 }}>{pct(n, LADDER[i - 1][1])} poprzedniego</span>}
            <span style={{ flex: 1 }} />
            <b style={{ fontVariantNumeric: 'tabular-nums' }}>{num(n)}</b>
            <span style={{ width: 118, textAlign: 'right', fontWeight: 600, color: i >= 3 ? C.primaryLight : C.text, fontVariantNumeric: 'tabular-nums' }}>{cost}</span>
          </div>
          <div style={{ height: 10, borderRadius: 5, background: al(C.disabled, 0.16), overflow: 'hidden' }}>
            <div
              style={{
                width: `${(Math.log10(n + 1) / max) * 100}%`,
                height: '100%',
                borderRadius: 5,
                background: `linear-gradient(90deg, ${C.primaryDark}, ${C.primary})`,
                ...(still ? null : { transformOrigin: '0 50%', animation: `sys-grow-x .7s cubic-bezier(.22,1,.36,1) ${i * 90}ms both` }),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

const AGENT_Q = ['Co powinienem wyłączyć w pierwszej kolejności?', 'Gdzie zwiększyć budżet?', 'Która kreacja daje najtańszych uczniów?']
const AGENT_A = [
  'W pierwszej kolejności wyłącz zestaw „Wiek 18-24 · uczniowie”. Płatna próbna kosztuje tam 480 zł, a w reklamie „Szukamy 5 maturzystów” 150 zł.',
  'Zwiększ budżet reklamy „Szukamy 5 maturzystów”. Ma najtańszą płatną próbną (150 zł) i przyprowadziła 6 z 8 zapisanych uczniów.',
  'Najtańszych uczniów daje reklama „Szukamy 5 maturzystów”: 450 zł za ucznia. „Korepetytor był. Efektu nie było?” kosztuje 2 280 zł za jednego.',
]
const AGENT_STEPS = ['Pobrano dzienne migawki wydatku z Meta Marketing API', 'Leady połączone z reklamami po identyfikatorze reklamy', 'Policzono koszt za odbytą płatną próbną i koszt ucznia', 'Uruchomiono 9 reguł decyzyjnych']
/** `ad` to indeks kreacji z ADS, której dotyczy werdykt. */
const VERDICTS: Array<{ v: string; c: string; name: string; ad: number; m: Array<[string, string]>; why: string }> = [
  { v: 'Wyłącz', c: C.error, name: 'Zestaw „Wiek 18-24 · uczniowie”', ad: 1, m: [['Wydatek', '1 920 zł'], ['Płatne próbne', '4'], ['Koszt próbnej', '480 zł'], ['Częstotliwość', '3,4']], why: 'Najdroższa płatna próbna w kampanii, a te same osoby widzą reklamę po kilka razy.' },
  { v: 'Wymień kreację', c: C.warningDark, name: 'Statyk „Korepetytor był. Efektu nie było?”', ad: 2, m: [['Leady', '22'], ['Płatne próbne', '4'], ['Koszt próbnej', '570 zł']], why: 'Przyciąga dużo leadów, ale tylko 4 z 22 doszły do płatnej próbnej. Problem jest w przekazie, nie w budżecie.' },
  { v: 'Zwiększ budżet', c: C.primary, name: 'Statyk „Szukamy 5 maturzystów”', ad: 0, m: [['Wydatek', '2 700 zł'], ['Płatne próbne', '18'], ['Koszt próbnej', '150 zł'], ['Koszt ucznia', '450 zł']], why: 'Najtańsza płatna próbna i najwięcej zapisanych uczniów.' },
  { v: 'Czekaj', c: C.info, name: 'Statyk „Rodzicu, nie musisz tego rozumieć”', ad: 3, m: [['Dni emisji', '10'], ['Wydatek', '210 zł'], ['Leady', '2']], why: 'Za mało danych na decyzję. Kohorty niedojrzałe są pomijane.' },
]

function Agent() {
  const { s, set, still } = useSys()
  const [k, setK] = React.useState(0)
  const thinking = s.agentStage === 'thinking'
  React.useEffect(() => {
    if (!thinking) return
    setK(0)
    const t = window.setInterval(() => setK((x) => x + 1), still ? 1 : 650)
    return () => window.clearInterval(t)
  }, [thinking, s.agentQ, still])
  React.useEffect(() => {
    if (thinking && k >= AGENT_STEPS.length + 1) set({ agentStage: 'done', ring: 'verdict' })
  }, [thinking, k, set])
  const ask = (i: number) => set({ agentQ: i, agentStage: 'thinking', ring: null })
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 20 }}>
      <div style={{ ...CARD, padding: 18, display: 'flex', flexDirection: 'column', minHeight: 520, background: `linear-gradient(180deg, ${al(C.primary, 0.07)} 0%, transparent 38%)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, fontWeight: 700 }}>
          <I n="SmartToy" s={22} c={C.primary} /> Rozmowa z analitykiem
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {AGENT_Q.map((q, i) => (
            <div key={q} className="sys-hit" onClick={() => ask(i)} style={{ padding: '7px 12px', borderRadius: 16, border: `1px solid ${al(C.primary, 0.45)}`, color: C.primary, fontSize: 13, fontWeight: 600, background: s.agentQ === i ? al(C.primary, 0.12) : 'transparent' }}>
              {q}
            </div>
          ))}
        </div>
        <div style={{ flex: 1, marginTop: 16, display: 'grid', gap: 12, alignContent: 'start' }}>
          {s.agentQ === null && (
            <div style={{ justifySelf: 'center', textAlign: 'center', color: C.text2, fontSize: 13.5, lineHeight: 1.5, maxWidth: 360, marginTop: 70 }}>
              <I n="AutoAwesome" s={34} c={al(C.primary, 0.7)} st={{ margin: '0 auto 10px' }} />
              Wybierz pytanie powyżej. Analityk odpowie na podstawie wydatku, leadów i lekcji próbnych z tej kampanii.
            </div>
          )}
          {s.agentQ !== null && (
            <div style={{ justifySelf: 'end', maxWidth: '85%', background: al(C.primary, 0.14), borderRadius: 12, padding: '9px 13px', fontSize: 14 }}>{AGENT_Q[s.agentQ]}</div>
          )}
          {thinking && (
            <div style={{ background: C.bg, borderRadius: 12, padding: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600 }}>
                <Spinner c={C.primary} /> Analizuję dane kampanii…
              </div>
              <div style={{ display: 'grid', gap: 6, marginTop: 10 }}>
                {AGENT_STEPS.slice(0, k).map((l) => (
                  <div key={l} className="sys-rise" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: C.text2 }}>
                    <I n="Check" s={15} c={C.primary} /> {l}
                  </div>
                ))}
              </div>
            </div>
          )}
          {s.agentStage === 'done' && s.agentQ !== null && (
            <div style={{ background: C.bg, borderRadius: 12, padding: 14, fontSize: 14, lineHeight: 1.55 }}>
              <Typed text={AGENT_A[s.agentQ]} cps={110} />
            </div>
          )}
        </div>
        <div className="sys-hit" onClick={() => set({ toast: 'W podglądzie wybierz jedno z gotowych pytań.' })} style={{ display: 'flex', alignItems: 'center', border: `1px solid ${C.borderMedium}`, borderRadius: 12, padding: '10px 12px', color: C.disabled, fontSize: 14 }}>
          <span style={{ flex: 1 }}>Zapytaj o kampanie…</span>
          <I n="Send" s={20} c={C.primary} />
        </div>
      </div>
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
          <Overline>Werdykty analityka</Overline>
          <span style={{ fontSize: 12, color: C.text2 }}>Kampania „Matura 2026”, ostatnie 60 dni</span>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {VERDICTS.map((f, i) => (
            <div key={f.name} style={{ display: 'flex', gap: 14, borderRadius: 12, borderLeft: `3px solid ${f.c}`, background: al(f.c, 0.05), padding: '12px 16px', ...ring(s.ring === 'verdict' && i === [0, 2, 2][s.agentQ ?? 0]) }}>
              <div className="sys-hit" onClick={() => set({ adView: f.ad })} style={{ alignSelf: 'flex-start' }}>
                <AdArt i={f.ad} w={72} h={90} r={8} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{f.name}</span>
                  <Chip label={f.v} color={f.c} filled />
                </div>
                <div style={{ display: 'flex', gap: 22, marginTop: 6 }}>
                  {f.m.map(([a, b]) => (
                    <div key={a}>
                      <div style={{ fontSize: 11.5, color: C.text2 }}>{a}</div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{b}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 13, color: C.text2, marginTop: 6 }}>{f.why}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Meta Ads → Przegląd: liczby, wykres wydatku, drabina kosztów, kreacje i wejście do analityka. */
function MetaOverview({ askAgent }: { askAgent: () => void }) {
  const { s, set } = useSys()
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1.25fr 1fr 1fr 1fr 1fr', gap: 14 }}>
        <Kpi label="Wydatek" to={TOT.spend} suffix={"\u00A0zł"} sub="4 reklamy · 2 zestawy" spark={weekly(DAILY.spend.slice(N_DAYS % 7))} />
        <Kpi label="Leady" to={TOT.leads} sub={`koszt leada ${pln(Math.round(TOT.spend / TOT.leads))}`} spark={weekly(DAILY.leads.slice(N_DAYS % 7))} />
        <Kpi label="Płatne próbne" to={TOT.trials} sub={`jakość leadów ${Math.round((TOT.trials / TOT.leads) * 100)}%`} />
        <Kpi label="Zapisani uczniowie" to={TOT.enrolled} sub={`próbne na zapis ${(TOT.trials / TOT.enrolled).toFixed(1).replace('.', ',')}`} />
        <Kpi label="Kotwica A · koszt próbnej" to={Math.round(TOT.spend / TOT.trials)} suffix={"\u00A0zł"} sub="decyzje tygodniowe" accent />
        <Kpi label="Kotwica B · koszt ucznia" to={Math.round(TOT.spend / TOT.enrolled)} suffix={"\u00A0zł"} sub="rewizja miesięczna" accent />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
        <div style={{ ...CARD, padding: '16px 18px' }}>
          <Overline st={{ color: C.text2, marginBottom: 14 }}>Wydatek dzień po dniu</Overline>
          <SpendChart />
        </div>
        <div style={{ ...CARD, padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
            <Overline>Drabina kosztów</Overline>
            <span style={{ fontSize: 11.5, color: C.text2 }}>skala logarytmiczna, porównuj liczby</span>
          </div>
          <Ladder />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) 1.3fr', gap: 14 }}>
        {ADS.map((a, i) => {
          const [bl, bc] = bucketOf(a)
          const off = s.adOff.includes(i)
          return (
            <div key={a.title} className="sys-row" onClick={() => set({ adView: i })} style={{ ...CARD, padding: 12, display: 'flex', gap: 12, opacity: off ? 0.55 : 1 }}>
              <AdArt i={i} w={112} h={140} />
              <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: 10.5, color: C.text2, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.set}</div>
                <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.25, marginTop: 3 }}>{a.title}</div>
                <div style={{ marginTop: 6 }}>
                  <Chip label={off ? 'wyłączona' : bl} color={off ? C.text2 : bc} st={{ height: 20, fontSize: 11.5, background: al(off ? C.text2 : bc, 0.12), border: 'none' }} />
                </div>
                <span style={{ flex: 1 }} />
                <div style={{ fontSize: 11, color: C.text2 }}>Koszt próbnej</div>
                <div style={{ fontSize: a.trials > 0 ? 19 : 15, fontWeight: 700, lineHeight: '26px', whiteSpace: 'nowrap', color: costTone(a) }}>{zlOr(per(a.spend, a.trials))}</div>
              </div>
            </div>
          )
        })}
        <div style={{ borderRadius: 16, padding: 16, border: `1px solid ${al('#8B5CF6', 0.5)}`, background: `linear-gradient(135deg, ${al('#8B5CF6', 0.22)} 0%, ${al(C.primary, 0.12)} 100%)`, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700 }}>
            <I n="AutoAwesome" s={20} c="#C4B5FD" /> Analityk kampanii
          </div>
          <div style={{ fontSize: 13, color: C.text2, marginTop: 6, lineHeight: 1.45 }}>Przejrzy te liczby i powie, co wyłączyć, a gdzie zwiększyć budżet.</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {VERDICTS.map((v) => (
              <Chip key={v.v} label={v.v} color={v.c} st={{ height: 21, fontSize: 11.5, background: al(v.c, 0.12), border: 'none' }} />
            ))}
          </div>
          <span style={{ flex: 1 }} />
          <Btn small icon="SmartToy" on={askAgent} st={{ alignSelf: 'flex-start', marginTop: 10 }}>
            Zapytaj agenta
          </Btn>
        </div>
      </div>
    </div>
  )
}

/** Meta Ads → Kreacje (CreativeGallery): treść reklamy obok jej wyniku, zatrzymanie i wznowienie. */
function Creatives() {
  const { s, set } = useSys()
  const [filter, setFilter] = React.useState(0)
  const running = ADS.map((_, i) => i).filter((i) => !s.adOff.includes(i))
  const groups = [running, s.adOff, ADS.map((_, i) => i)]
  const shown = [...groups[filter]].sort((a, b) => a - b)
  return (
    <div>
      <Overline>Kreacje</Overline>
      <div style={{ fontSize: 13.5, color: C.text2, margin: '2px 0 12px' }}>Treść reklamy obok jej wyniku. Najpierw te, które przyprowadzają uczniów, zaraz po nich te, które palą budżet.</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {['Emitowane', 'Wyłączone i archiwum', 'Wszystkie'].map((l, i) => (
          <div key={l} className="sys-hit" onClick={() => setFilter(i)} style={{ height: 26, padding: '0 11px', borderRadius: 13, display: 'inline-flex', alignItems: 'center', fontSize: 12.5, fontWeight: filter === i ? 700 : 500, color: filter === i ? '#04150E' : C.text2, background: filter === i ? C.primary : 'transparent', border: `1px solid ${filter === i ? C.primary : C.divider}` }}>
            {l} · {groups[i].length}
          </div>
        ))}
      </div>
      {shown.length === 0 && <div style={{ fontSize: 14, color: C.text2, padding: '28px 0' }}>{filter === 0 ? 'Żadna reklama nie emituje w tej chwili.' : 'Nic w tej grupie.'}</div>}
      <div style={{ display: 'grid', gap: 10 }}>
        {shown.map((i) => {
          const a = ADS[i]
          const off = s.adOff.includes(i)
          const [bl, bc] = bucketOf(a)
          return (
            <div key={a.title} style={{ display: 'flex', gap: 16, padding: 12, borderRadius: 12, border: `1px solid ${C.divider}`, borderLeft: `3px solid ${bc}` }}>
              <div className="sys-hit" onClick={() => set({ adView: i })}>
                <AdArt i={i} w={80} h={100} r={10} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{a.title}</span>
                  <Chip label={bl} color={bc} st={{ height: 20, fontSize: 11.5, background: al(bc, 0.12), border: 'none' }} />
                  {off && <Chip label="Wyłączona reklama" st={{ height: 20, fontSize: 11.5 }} />}
                  <span style={{ fontSize: 12, color: C.text2 }}>
                    {adName(a)} · {a.set}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, color: C.text2, margin: '3px 0 8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.body}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {(
                    [
                      ['Wydatek', pln(a.spend)],
                      ['Wyświetlenia', num(a.imp)],
                      ['Leady', num(a.leads)],
                      ['Koszt leada', zlOr(per(a.spend, a.leads))],
                      ['Próbne', num(a.trials)],
                      ['Koszt próbnej', zlOr(per(a.spend, a.trials))],
                    ] as Array<[string, string]>
                  ).map(([l, v], j) => (
                    <div key={l} style={{ minWidth: 96 }}>
                      <div style={{ fontSize: 11.5, color: C.text2 }}>{l}</div>
                      <div style={{ fontSize: 14, fontWeight: j === 5 ? 700 : 500, color: j === 5 ? costTone(a) : C.text }}>{v}</div>
                    </div>
                  ))}
                  <span style={{ flex: 1 }} />
                  {off ? (
                    <Btn small variant="outlined" on={() => set((p) => ({ adOff: p.adOff.filter((x) => x !== i), toast: 'Reklama wznowiona w Meta.' }))}>
                      Wznów
                    </Btn>
                  ) : (
                    <Btn small variant="outlined" on={() => set({ adStop: i })} st={{ borderColor: al(C.error, 0.6), color: C.error }}>
                      Zatrzymaj
                    </Btn>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Meta Ads → Porównania (ComparisonPanel, tryb „Słupki”): własne zestawienie kreacji według wybranego wskaźnika. */
const CMP: Array<[string, (a: Ad) => number | null, (n: number) => string, boolean]> = [
  ['Koszt próbnej', (a) => per(a.spend, a.trials), pln, true],
  ['Koszt leada', (a) => per(a.spend, a.leads), pln, true],
  ['Wydatek', (a) => a.spend, pln, false],
  ['Leady', (a) => a.leads, num, false],
  ['Odbyte płatne próbne', (a) => a.trials, num, false],
  ['Zapisani uczniowie', (a) => a.enrolled, num, false],
  ['CTR', (a) => (a.clicks / a.imp) * 100, (n) => `${n.toFixed(2).replace('.', ',')}%`, false],
]
function Compare() {
  const { s, set, still } = useSys()
  const [, get, fmt, lowerBetter] = CMP[s.cmp]
  const vals = ADS.map(get)
  const max = Math.max(...vals.map((v) => v ?? 0), 1)
  const known = vals.filter((v): v is number => v !== null)
  const best = lowerBetter ? Math.min(...known) : Math.max(...known)
  return (
    <div>
      <Overline>Co z czym zestawić</Overline>
      <div style={{ fontSize: 13.5, color: C.text2, margin: '2px 0 12px' }}>Wybierz wskaźnik. Wykres składa się z tego, co zaznaczysz.</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
        {CMP.map(([l], i) => (
          <div key={l} className="sys-hit" onClick={() => set({ cmp: i })} style={{ height: 28, padding: '0 12px', borderRadius: 14, display: 'inline-flex', alignItems: 'center', fontSize: 12.5, fontWeight: s.cmp === i ? 700 : 500, color: s.cmp === i ? '#04150E' : C.text2, background: s.cmp === i ? C.primary : 'transparent', border: `1px solid ${s.cmp === i ? C.primary : C.divider}` }}>
            {l}
          </div>
        ))}
      </div>
      <div style={{ ...CARD, padding: '8px 20px' }}>
        {ADS.map((a, i) => {
          const v = vals[i]
          const top = v !== null && v === best
          return (
            <div key={`${a.title}-${s.cmp}`} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderTop: i ? `1px solid ${al(C.divider, 0.7)}` : 'none' }}>
              <div className="sys-hit" onClick={() => set({ adView: i })}>
                <AdArt i={i} w={64} h={80} r={10} />
              </div>
              <div style={{ width: 290 }}>
                <div style={{ fontSize: 15.5, fontWeight: 600 }}>{a.title}</div>
                <div style={{ fontSize: 12.5, color: C.text2, marginTop: 2 }}>{a.set}</div>
              </div>
              <div style={{ flex: 1, height: 32, borderRadius: 8, background: al(C.disabled, 0.12), overflow: 'hidden' }}>
                {v !== null && (
                  <div style={{ width: `${v > 0 ? Math.max((v / max) * 100, 1.5) : 0}%`, height: '100%', borderRadius: 7, background: top ? `linear-gradient(90deg, ${C.primaryDark}, ${C.primary})` : al(C.text2, 0.32), ...(still ? null : { transformOrigin: '0 50%', animation: `sys-grow-x .6s cubic-bezier(.22,1,.36,1) ${i * 70}ms both` }) }} />
                )}
              </div>
              <div style={{ width: 130, textAlign: 'right', fontSize: 19, fontWeight: 700, color: v === null ? C.text2 : top ? C.primaryLight : C.text, fontVariantNumeric: 'tabular-nums' }}>{v === null ? 'za wcześnie' : fmt(v)}</div>
              <div style={{ width: 92 }}>{top && <Chip label={lowerBetter ? 'najtaniej' : 'najwięcej'} color={C.primary} st={{ height: 20, fontSize: 11.5, background: al(C.primary, 0.12), border: 'none' }} />}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Okna nad ekranem: podgląd kreacji w pełnym rozmiarze i potwierdzenie zatrzymania reklamy (CreativeGallery). */
function AdDialogs() {
  const { s, set } = useSys()
  if (s.adView === null && s.adStop === null) return null
  const close = () => set({ adView: null, adStop: null })
  const i = (s.adStop ?? s.adView) as number
  const a = ADS[i]
  return (
    <div data-drawer onClick={close} style={{ position: 'absolute', inset: 0, zIndex: 12, background: 'rgba(0,0,0,0.55)', display: 'grid', placeItems: 'center' }}>
      {s.adStop !== null ? (
        <div className="sys-rise" onClick={(e) => e.stopPropagation()} style={{ width: 520, background: C.paper, border: `1px solid ${C.divider}`, borderRadius: 20, padding: 26 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>Zatrzymać tę reklamę?</div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 16 }}>
            <AdArt i={i} w={64} h={80} r={8} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{a.title}</div>
              <div style={{ fontSize: 13.5, color: C.text2, marginTop: 2 }}>
                Wydała {pln(a.spend)} · {a.leads} leadów · {a.trials} odbytych próbnych.
              </div>
            </div>
          </div>
          <div style={{ fontSize: 13.5, color: C.text2, marginTop: 14, lineHeight: 1.5 }}>Reklama przestanie się wyświetlać w Meta. Zmiana jest odwracalna: wznowisz ją przyciskiem „Wznów” w zakładce „Wyłączone i archiwum”.</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 20 }}>
            <Btn small variant="text" on={close}>
              Anuluj
            </Btn>
            <Btn small on={() => set((p) => ({ adOff: [...p.adOff, i], adStop: null, adView: null, toast: 'Reklama zatrzymana w Meta.' }))} st={{ background: C.error, color: '#1A0707' }}>
              Zatrzymaj w Meta
            </Btn>
          </div>
        </div>
      ) : (
        <div className="sys-rise" onClick={(e) => e.stopPropagation()} style={{ width: 760, background: C.paper, border: `1px solid ${C.divider}`, borderRadius: 20, padding: 26, display: 'flex', gap: 24 }}>
          <AdArt i={i} w={320} h={400} r={14} />
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11.5, color: C.text2, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{a.set}</div>
                <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25 }}>{a.title}</div>
              </div>
              <Close on={close} />
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.55, marginTop: 12 }}>{a.body}</div>
            <div style={{ marginTop: 12 }}>
              <Chip label={a.cta} color={C.text} st={{ background: al(C.text, 0.08), border: 'none' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
              {(
                [
                  ['Wydatek', pln(a.spend), C.text],
                  ['Leady', num(a.leads), C.text],
                  ['Próbne', num(a.trials), C.text],
                  ['Koszt próbnej', zlOr(per(a.spend, a.trials)), costTone(a)],
                ] as Array<[string, string, string]>
              ).map(([l, v, c]) => (
                <div key={l} style={{ background: C.bg, borderRadius: 12, padding: '10px 14px' }}>
                  <div style={{ fontSize: 11.5, color: C.text2 }}>{l}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: c }}>{v}</div>
                </div>
              ))}
            </div>
            <span style={{ flex: 1 }} />
            <div style={{ fontSize: 12, color: C.text2, marginTop: 14 }}>{adName(a)}</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              {!s.adOff.includes(i) && (
                <Btn small variant="outlined" on={() => set({ adStop: i, adView: null })} st={{ borderColor: al(C.error, 0.6), color: C.error }}>
                  Zatrzymaj
                </Btn>
              )}
              <Btn small variant="outlined" on={close}>
                Zamknij
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/** Zakres dat jako etykieta. W podglądzie okno czasu jest jedno, więc nie udaje listy rozwijanej. */
function Range({ label }: { label: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, height: 32, padding: '0 12px', borderRadius: 10, border: `1px solid ${C.divider}`, fontSize: 13, fontWeight: 600, color: C.text2 }}>
      <I n="CalendarMonth" s={17} /> {label}
    </div>
  )
}

export function Marketing() {
  const { s, set, still } = useSys()
  const total = CONV.reduce((a, r) => [a[0] + r[1], a[1] + r[2], a[2] + r[3]], [0, 0, 0])
  const askAgent = () => set({ metaView: 3, agentQ: 0, agentStage: 'thinking', ring: null })
  return (
    <Page>
      <SubTabs items={MKT_TABS} only={[0, 2]} active={s.mktTab} onTab={(i) => set({ mktTab: i })} st={{ marginBottom: 16 }} />
      {s.mktTab === 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Zestawienia</div>
              <div style={{ fontSize: 13.5, color: C.text2 }}>Konwersja leadów per kampania w wybranym zakresie czasu.</div>
            </div>
            <Range label="Ostatnie 30 dni" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
            {(
              [
                ['Wszystkich leadów', total[0], C.text],
                ['Zapisanych', total[1], C.primaryLight],
                ['Straconych', total[2], C.error],
                ['W toku', total[0] - total[1] - total[2], C.warningDark],
              ] as Array<[string, number, string]>
            ).map(([l, v, c]) => (
              <div key={l} style={{ ...CARD, padding: 18 }}>
                <div style={{ fontSize: 12.5, color: C.text2 }}>{l}</div>
                <div style={{ fontSize: 30, fontWeight: 700, color: c, fontVariantNumeric: 'tabular-nums' }}>
                  <Up to={v} />
                </div>
                <div style={{ height: 5, borderRadius: 3, background: al(C.disabled, 0.16), marginTop: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${(v / total[0]) * 100}%`, height: '100%', borderRadius: 3, background: c, ...(still ? null : { transformOrigin: '0 50%', animation: 'sys-grow-x .7s cubic-bezier(.22,1,.36,1) both' }) }} />
                </div>
              </div>
            ))}
          </div>
          <Grid
            cols="2fr 1fr 1fr 1fr 1.4fr"
            head={['Kampania / Źródło', 'Leadów', 'Zapisanych', 'Straconych', '% konwersji']}
            rowH={54}
            rows={CONV.map(([n, a, b, c], i) => ({
              k: n,
              cells: [
                <b key="n">{n}</b>,
                a,
                b,
                c,
                <div key="p" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <b style={{ color: C.primaryLight, width: 40 }}>{Math.round((b / a) * 100)}%</b>
                  <div style={{ flex: 1, maxWidth: 150, height: 7, borderRadius: 4, background: al(C.disabled, 0.16), overflow: 'hidden' }}>
                    <div style={{ width: `${(b / a / 0.3) * 100}%`, height: '100%', borderRadius: 4, background: C.primary, ...(still ? null : { transformOrigin: '0 50%', animation: `sys-grow-x .7s cubic-bezier(.22,1,.36,1) ${i * 80}ms both` }) }} />
                  </div>
                </div>,
              ],
            }))}
          />
        </div>
      )}
      {s.mktTab === 2 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Koszt pozyskania</div>
            <Range label="Ostatnie 60 dni" />
            <span style={{ flex: 1 }} />
            <Toggle items={['Przegląd', 'Kreacje', 'Porównania', 'Agent']} active={s.metaView} onPick={(i) => set({ metaView: i })} />
            <Btn small icon="SmartToy" on={askAgent}>
              Zapytaj agenta
            </Btn>
          </div>
          {s.metaView === 0 && <MetaOverview askAgent={askAgent} />}
          {s.metaView === 1 && <Creatives />}
          {s.metaView === 2 && <Compare />}
          {s.metaView === 3 && <Agent />}
        </div>
      )}
      <AdDialogs />
    </Page>
  )
}

/* ---------- Uczniowie: lista (AdminStudentsTab) ---------- */

export const STUDENTS = [
  { name: 'Ola Piotrowska', mail: 'ola.piotrowska@gmail.com', guardian: 'Marta Piotrowska', tutor: 'Jan Kowalski', level: 'Liceum · klasa 3', credits: 7, paid: 'ost. 1 lis', first: '3 wrz 2026', src: 'Polecenie' },
  { name: 'Kuba Malinowski', mail: 'kuba.malinowski@gmail.com', guardian: 'Adam Malinowski', tutor: 'Jan Kowalski', level: 'Liceum · klasa 2', credits: 3, paid: 'ost. 20 paź', first: '14 wrz 2026', src: 'Meta · Matura 2027' },
  { name: 'Hania Nowicka', mail: 'hania.nowicka@wp.pl', guardian: 'Ewa Nowicka', tutor: 'Jan Kowalski', level: 'Szkoła podstawowa · klasa 8', credits: 5, paid: 'ost. 27 paź', first: '21 wrz 2026', src: 'Meta · Egzamin 8-klasisty' },
  { name: 'Wiktor Bąk', mail: 'wiktor.bak@onet.pl', guardian: 'Iwona Bąk', tutor: 'Magdalena Kowalczyk', level: 'Liceum · klasa 1', credits: 1, paid: 'ost. 12 paź', first: '5 paź 2026', src: 'Strona WWW' },
  { name: 'Zosia Wiśniewska', mail: 'k.wisniewska@gmail.com', guardian: 'Katarzyna Wiśniewska', tutor: 'Jan Kowalski', level: 'Liceum · klasa 3', credits: 0, paid: 'ost. 3 lis', first: '4 lis 2026', src: 'Meta · Matura 2027' },
  { name: 'Igor Sadowski', mail: 'igor.sadowski@gmail.com', guardian: 'Paweł Sadowski', tutor: 'Piotr Nowak', level: 'Liceum · klasa 2', credits: 0, paid: '', first: '6 paź 2026', src: 'Ręcznie' },
]
const STU_VIEWS = ['Indywidualni (6)', 'Grupowi (19)', 'Kursy specjalne (0)', 'Opłaty', 'Archiwum (2)', 'Konta', 'Regulamin']

export function StudentsList() {
  const { s, set } = useSys()
  return (
    <Page>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 18, fontWeight: 700 }}>Uczniowie indywidualni</div>
        <Chip label={`${STUDENTS.length}`} color={C.primary} st={{ height: 22, background: al(C.primary, 0.12), border: 'none' }} />
        <span style={{ flex: 1 }} />
        <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ display: 'flex', alignItems: 'center', gap: 8, border: `1px solid ${LINE}`, borderRadius: 12, padding: '8px 12px', width: 340 }}>
          <I n="Search" s={20} c={MUTED} />
          <span style={{ fontSize: 13.5, color: '#6B7280' }}>Szukaj po nazwisku, emailu lub telefonie</span>
        </div>
      </div>
      {s.stuView === 0 ? (
        <>
          <div style={{ fontSize: 13.5, color: C.text2, marginBottom: 14 }}>Uczniowie na zajęciach jeden na jeden. Kliknij wiersz, żeby otworzyć kartę ucznia.</div>
          <Grid
            cols="1.5fr 1.2fr 1.4fr 0.8fr 0.6fr 1fr 0.9fr 1.3fr 0.9fr"
            head={['Uczeń', 'Tutor', 'Poziom', 'Status', 'Kredyty', 'Wpłata', 'Pierwsza lekcja', 'Źródło', 'Akcje']}
            rowH={62}
            rows={STUDENTS.map((u, i) => ({
              k: u.name,
              on: () => set({ student: i, stuTab: 0 }),
              cells: [
                <span key="n" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <NameAvatar name={u.name} size={36} />
                  <b>{u.name}</b>
                </span>,
                u.tutor,
                <span key="l" style={{ color: C.text2, fontSize: 13 }}>
                  {u.level}
                </span>,
                <Chip key="s" label="Aktywny" color={C.primary} filled />,
                <b key="c">{u.credits}</b>,
                u.paid ? (
                  <span key="p">
                    <Chip label="Opłacona" color={C.primary} filled />
                    <div style={{ fontSize: 11.5, color: C.text2, marginTop: 2 }}>{u.paid}</div>
                  </span>
                ) : (
                  <Chip key="p" label="Brak wpłaty" color={C.warningDark} />
                ),
                u.first,
                <span key="z" style={{ fontSize: 13, color: C.text2 }}>
                  {u.src}
                </span>,
                <span key="a" style={{ display: 'flex', gap: 10 }} onClick={(e) => e.stopPropagation()}>
                  <span className="sys-hit" onClick={() => set({ toast: NOPE })}>
                    <I n="Settings" s={20} c={C.text2} />
                  </span>
                  <span className="sys-hit" onClick={() => set({ toast: NOPE })}>
                    <I n="Archive" s={20} c={C.text2} />
                  </span>
                  <span className="sys-hit" onClick={() => set({ student: i, stuTab: 0 })}>
                    <I n="OpenInNew" s={20} c={C.primary} />
                  </span>
                </span>,
              ],
            }))}
          />
        </>
      ) : (
        <Missing inner label={STU_VIEWS[s.stuView]} />
      )}
    </Page>
  )
}

/* ---------- Kursy grupowe (AdminClassroomsTab + ClassroomSettingsDrawer) ---------- */

const KURSY = [
  { name: 'Grupa maturalna: Matematyka', subject: 'Matematyka', tutor: 'Jan Kowalski', n: 8, students: ['Ola Piotrowska', 'Kuba Malinowski', 'Zosia Wiśniewska', 'Igor Sadowski'] },
  { name: 'Przygotowanie do E8', subject: 'Matematyka', tutor: 'Magdalena Kowalczyk', n: 6, students: ['Hania Nowicka', 'Lena Jabłońska', 'Tymon Górski'] },
  { name: 'Kurs angielskiego B2', subject: 'Angielski', tutor: 'Aleksandra Wójcik', n: 5, students: ['Wiktor Bąk', 'Maja Krawczyk', 'Filip Wróbel'] },
]

export function Classrooms() {
  const { s, set } = useSys()
  const K = s.kurs !== null ? KURSY[s.kurs] : null
  const shown = React.useRef(KURSY[0])
  if (K) shown.current = K
  const E = shown.current
  return (
    <>
      <Page>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Kursy grupowe</div>
          <Chip label={KURSY.length} color={C.primary} filled />
          <span style={{ flex: 1 }} />
          <Btn small icon="Add">
            Utwórz kurs
          </Btn>
        </div>
        <div className="sys-hit" onClick={() => set({ toast: NOPE })} style={{ display: 'flex', alignItems: 'center', gap: 8, border: `1px solid ${LINE}`, borderRadius: 12, padding: '9px 12px', marginBottom: 14 }}>
          <I n="Search" s={20} c={MUTED} />
          <span style={{ fontSize: 13.5, color: '#6B7280' }}>Szukaj grupy, korepetytora, przedmiotu…</span>
        </div>
        {KURSY.map((k, i) => (
          <div key={k.name} className="sys-row" onClick={() => set({ kurs: i, kursTab: 0 })} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 8px', borderBottom: `1px solid ${C.divider}` }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: al(C.primary, 0.14), color: C.primary, display: 'grid', placeItems: 'center' }}>
              <I n="Groups" s={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 15.5, fontWeight: 700 }}>{k.name}</span>
                <Chip label={k.subject} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: C.text2, marginTop: 2 }}>
                <I n="Person" s={15} /> {k.tutor} · {k.n} uczniów
              </div>
            </div>
            <I n="ChevronRight" c={C.text2} />
          </div>
        ))}
      </Page>

      <Drawer open={!!K} width={560}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.25 }}>{E.name}</div>
            <div style={{ fontSize: 14, color: C.text2, marginTop: 4 }}>
              {E.tutor} · {E.subject} · {E.n} uczniów
            </div>
          </div>
          <Close on={() => set({ kurs: null })} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Btn icon="PlayArrow" on={() => set({ toast: 'W podglądzie kurs się nie otwiera.' })}>
            Wejdź do kursu
          </Btn>
        </div>
        <SubTabs
          items={[
            ['', 'Ustawienia'],
            ['', 'Uczestnicy'],
            ['', 'Wiadomości'],
          ]}
          active={s.kursTab}
          onTab={(i) => set({ kursTab: i })}
          st={{ margin: '20px 0' }}
        />
        {s.kursTab === 0 && (
          <div style={{ display: 'grid', gap: 18 }}>
            <Field label="Link do platformy" value="https://meet.google.com/abc-defg-hij" />
            <Field label="Maks. liczba uczestników" value="10" />
            <Field label="Opis kursu" rows={3} value={'Zajęcia raz w tygodniu, 90 minut.\nMateriały i zadania są w zakładce kursu.'} />
          </div>
        )}
        {s.kursTab === 1 && (
          <div>
            <Overline st={{ marginBottom: 8 }}>Tutor prowadzący</Overline>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <NameAvatar name={E.tutor} size={34} /> <b>{E.tutor}</b>
            </div>
            <Overline st={{ marginBottom: 8 }}>Uczniowie ({E.n})</Overline>
            {E.students.map((n) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${al(C.divider, 0.7)}` }}>
                <NameAvatar name={n} size={30} /> {n}
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <Btn small variant="outlined" icon="GroupAdd">
                Dodaj ucznia
              </Btn>
            </div>
          </div>
        )}
        {s.kursTab === 2 && (
          <div style={{ display: 'grid', gap: 18 }}>
            <FakeSelect label="Szablon wiadomości" value="Przypomnienie o zajęciach" w={504} />
            <Field label="Temat" value="Jutro zajęcia grupy" />
            <Field label="Treść" rows={3} value={'Dzień dobry,\nprzypominamy o jutrzejszych zajęciach o 17:00.'} />
            <div>
              <Btn icon="Send" on={() => set({ toast: 'Wiadomość wysłana do uczestników' })}>
                Wyślij
              </Btn>
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}

/* ---------- Treści (CopyTab, SentMessagesView, FlowApprovalsDialog) ---------- */

type Msg = { section: string; label: string; ch: 'sms' | 'mail' | 'ai'; body: string; subject?: string }
const MSGS: Msg[] = [
  // Treść domyślna z aplikacji (config\messageDefaults.ts, lead.welcome.sms).
  { section: 'Uczeń: konto i powitanie', label: 'SMS powitalny do nowego leada', ch: 'sms', body: 'Cześć {{leadFirstName}}! Dziękujemy za zgłoszenie do {{schoolName}}. Wkrótce zadzwonimy, żeby dobrać korepetytora i termin lekcji próbnej. Pytania? {{supportContactPhone}}' },
  { section: 'Uczeń: konto i powitanie', label: 'Weryfikacja adresu e-mail', ch: 'mail', subject: 'Potwierdź adres e-mail', body: 'Cześć {{name}},\nkliknij przycisk, żeby potwierdzić adres i aktywować konto.' },
  { section: 'Uczeń: rezerwacja i płatność', label: 'Stała lekcja ustalona po pierwszym zakupie', ch: 'mail', subject: 'Twój stały termin lekcji', body: 'Dzień dobry,\nstały termin lekcji: {{lessonDateTime}}. Prowadzi {{tutorName}}.' },
  { section: 'Przypomnienia', label: 'Zaległość w płatności', ch: 'sms', body: 'Dzień dobry, przypominamy o płatności za lekcje w {{schoolName}}. Link do płatności: {{paymentUrl}}' },
  { section: 'Sprzedaż (seterzy)', label: 'Nowy SMS od rodzica: powiadomienie setera', ch: 'sms', body: 'Nowy SMS od {{leadName}}: {{messagePreview}}' },
  { section: 'Formuły AI', label: 'Formuła podsumowania lekcji próbnej (AI)', ch: 'ai', body: 'Zadania\nMocne strony\nSłabe strony\nPoziom\nPlan nauki\nPodsumowanie (+ i −)' },
]
const SAMPLE: Record<string, string> = { leadFirstName: 'Kasia', schoolName: 'Sigma Study', supportContactPhone: '+48 600 100 200', name: 'Jan', lessonDateTime: 'środa, 17:00', tutorName: 'Marek Nowak', paymentUrl: 'sigma-study.com/p/7f3', leadName: 'Anna Lewandowska', messagePreview: 'Dzień dobry, pasuje nam środa 18:00.' }
const fill = (t: string) => t.replace(/\{\{(\w+)\}\}/g, (_, k: string) => SAMPLE[k] ?? k)
const CH_ICON = { sms: 'Sms', mail: 'Email', ai: 'AutoAwesome' }

const SENT: Array<[string, string[][]]> = [
  [
    'Dziś',
    [
      ['10:43', 'Anna Lewandowska', 'sms', 'SMS powitalny do nowego leada', 'Wysłano'],
      ['10:43', 'Anna Lewandowska', 'mail', 'Mail powitalny do nowego leada', 'Wysłano'],
      ['09:00', 'Igor Sadowski', 'sms', 'Zaległość w płatności', 'Wysłano'],
      ['08:00', 'Hania Nowicka', 'sms', 'Przypomnienie o lekcji', 'Wysłano'],
      ['08:00', 'Kuba Malinowski', 'sms', 'Przypomnienie o lekcji', 'Wysłano'],
    ],
  ],
  [
    'Wczoraj',
    [
      ['18:05', 'Maja Krawczyk', 'sms', 'SMS: podsumowanie lekcji próbnej czeka w panelu', 'Wysłano'],
      ['16:10', 'Tomasz Zieliński', 'sms', 'SMS powitalny do nowego leada', 'Wysłano'],
      ['12:30', 'Filip Wróbel', 'mail', 'Zaległość w płatności', 'Pominięto'],
    ],
  ],
]
const AI_MSGS = [
  { to: 'Maja Krawczyk (rodzic)', ch: 'SMS', text: 'Dzień dobry! Maja świetnie poradziła sobie na lekcji próbnej, szczególnie z wykresami. Czy mogę zaproponować stały termin w czwartki o 17:00?' },
  { to: 'Filip Wróbel (rodzic)', ch: 'SMS', text: 'Dzień dobry, Filip nie był na poniedziałkowej lekcji. Czy wszystko w porządku? Chętnie znajdziemy nowy termin.' },
]

export function Tresci() {
  const { s, set, still } = useSys()
  const M = MSGS[s.msg]
  const sections = [...new Set(MSGS.map((m) => m.section))]
  return (
    <>
      <div style={{ padding: '24px 32px 0' }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Treści</div>
        <div style={{ fontSize: 13.5, color: C.text2, marginTop: 4, marginBottom: 16, maxWidth: 1100 }}>
          Jedno miejsce na treść wszystkich maili i SMS-ów do uczniów i tutorów. Wybierz wiadomość z listy, edytuj i zapisz. Podgląd na żywo po prawej.
        </div>
        <Panel st={{ padding: 24 }}>
          <SubTabs
            items={[
              ['', 'Wiadomości'],
              ['', 'Kolejność'],
              ['', 'Wysłane'],
            ]}
            active={s.trTab}
            onTab={(i) => set({ trTab: i, aiDlg: false })}
            st={{ marginBottom: 20 }}
          />
          {s.trTab === 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 360px', gap: 20 }}>
              <div>
                {sections.map((sec) => (
                  <div key={sec} style={{ marginBottom: 12 }}>
                    <Overline st={{ color: C.text2, marginBottom: 4 }}>{sec}</Overline>
                    {MSGS.map((m, i) =>
                      m.section === sec ? (
                        <div key={m.label} className="sys-row" onClick={() => set({ msg: i })} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 10, fontSize: 13.5, fontWeight: i === s.msg ? 700 : 500, background: i === s.msg ? al(C.primary, 0.12) : undefined, color: i === s.msg ? C.primary : C.text }}>
                          <I n={CH_ICON[m.ch]} s={17} /> {m.label}
                        </div>
                      ) : null,
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Chip label="Podstawowa" color={C.primary} filled />
                  <Btn small variant="text" icon="Add">
                    Dodaj wersję
                  </Btn>
                  <Btn small variant="text" icon="StarBorder">
                    Ustaw jako domyślną
                  </Btn>
                </div>
                {M.subject && <Field label="Temat emaila" value={M.subject} />}
                <Field label={M.ch === 'sms' ? 'Treść SMS' : M.ch === 'mail' ? 'Treść emaila' : 'Układ sekcji (jedna linia = jeden nagłówek)'} rows={M.ch === 'ai' ? 6 : 4} value={M.body} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn small variant="outlined" icon="Refresh">
                    Przywróć domyślne
                  </Btn>
                  <Btn small icon="Save" on={() => set({ toast: 'Zmiany zapisane' })}>
                    Zapisz zmiany
                  </Btn>
                </div>
              </div>
              <div style={{ background: C.bg, borderRadius: 16, padding: 16, alignSelf: 'start' }}>
                <Overline st={{ color: C.text2, marginBottom: 10 }}>Podgląd na żywo</Overline>
                {M.ch === 'ai' ? (
                  <div style={{ fontSize: 13.5, color: C.text2 }}>Według tej formuły AI pisze podsumowanie lekcji próbnej dla rodzica.</div>
                ) : (
                  <div style={{ background: M.ch === 'sms' ? '#2A2F38' : '#fff', color: M.ch === 'sms' ? C.text : '#111827', borderRadius: 14, padding: 14, fontSize: 13.5, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                    {M.subject && <div style={{ fontWeight: 700, marginBottom: 6 }}>{M.subject}</div>}
                    {fill(M.body)}
                  </div>
                )}
              </div>
            </div>
          )}
          {s.trTab === 1 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <Toggle items={['Flow', 'Przebiegi', 'Tabela']} active={0} onPick={(i) => i > 0 && set({ toast: NOPE })} />
                <span style={{ flex: 1 }} />
                <Btn small variant="outlined" icon="Add">
                  Nowa kategoria
                </Btn>
                <Btn small icon="Add">
                  Nowy flow
                </Btn>
              </div>
              {s.aiLeft.length > 0 && (
                <Alert
                  tone="warning"
                  action={
                    <Btn small on={() => set({ aiDlg: true })}>
                      Do akceptacji ({s.aiLeft.length})
                    </Btn>
                  }
                >
                  AI napisało wiadomości, które czekają na Twoją akceptację, zanim wyjdą.
                </Alert>
              )}
              <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
                {[
                  ['Nowy lead', 'SMS powitalny, mail powitalny, powiadomienie setera', false],
                  ['Po lekcji próbnej', 'Zapis lekcji, wiadomość z AI do rodzica, zadanie dla setera', true],
                  ['Zaległa płatność', 'Przypomnienie po 3 dniach, kolejne po 7 dniach', false],
                ].map(([n, d, ai]) => (
                  <div key={n as string} className="sys-row" onClick={() => set({ toast: NOPE })} style={{ display: 'flex', alignItems: 'center', gap: 12, border: `1px solid ${C.divider}`, borderRadius: 12, padding: '12px 16px' }}>
                    <I n="Bolt" s={20} c={C.primary} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 700 }}>{n}</div>
                      <div style={{ fontSize: 12.5, color: C.text2 }}>{d}</div>
                    </div>
                    {ai && <Chip label="AI pisze tekst z Twojego polecenia" color={C.primary} icon="AutoAwesome" />}
                    <I n="ChevronRight" c={C.text2} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {s.trTab === 2 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <Toggle items={['Dziś', '3 dni', '7 dni', '30 dni']} active={s.sentRange} onPick={(i) => set({ sentRange: i, sentIn: 99 })} />
              </div>
              {SENT.slice(0, s.sentRange === 0 ? 1 : 2).map(([day, rows], di) => (
                <div key={day} style={{ marginBottom: 14, maxWidth: 860 }}>
                  <Overline st={{ marginBottom: 4 }}>{day}</Overline>
                  {(di === 0 ? rows.slice(Math.max(0, rows.length - s.sentIn)) : rows).map((r) => (
                    <div key={r[0] + r[1] + r[3]} className={still ? undefined : 'sys-rise'} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '9px 8px', borderBottom: `1px solid ${al(C.divider, 0.7)}`, fontSize: 14 }}>
                      <span style={{ width: 52, color: C.text2, fontVariantNumeric: 'tabular-nums' }}>{r[0]}</span>
                      <b style={{ width: 210 }}>{r[1]}</b>
                      <I n={r[2] === 'sms' ? 'Sms' : 'Email'} s={18} c={C.text2} />
                      <span style={{ flex: 1 }}>{r[3]}</span>
                      <Chip label={r[4]} color={r[4] === 'Wysłano' ? C.primary : C.text2} filled={r[4] === 'Wysłano'} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {s.trTab === 3 && <Missing inner label="Regulamin" />}
        </Panel>
      </div>

      {/* Wiadomości z AI do akceptacji (FlowApprovalsDialog) */}
      {s.aiDlg && (
        <div data-drawer onClick={() => set({ aiDlg: false })} style={{ position: 'absolute', inset: 0, zIndex: 12, background: 'rgba(0,0,0,0.55)', display: 'grid', placeItems: 'center' }}>
          <div className="sys-rise" onClick={(e) => e.stopPropagation()} style={{ width: 720, background: C.paper, border: `1px solid ${C.divider}`, borderRadius: 20, padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <I n="AutoAwesome" s={22} c={C.primary} />
              <div style={{ fontSize: 20, fontWeight: 700, flex: 1 }}>Wiadomości z AI do akceptacji</div>
              <Close on={() => set({ aiDlg: false })} />
            </div>
            <div style={{ fontSize: 13.5, color: C.text2, marginTop: 6 }}>AI napisało te wiadomości, ale czekają na Ciebie.</div>
            {s.aiLeft.length === 0 && <div style={{ fontSize: 15, marginTop: 24 }}>Nic nie czeka na akceptację.</div>}
            {AI_MSGS.map((m, i) =>
              s.aiLeft.includes(i) ? (
                <div key={m.to} style={{ border: `1px solid ${C.divider}`, borderRadius: 14, padding: 16, marginTop: 14 }}>
                  <div style={{ fontSize: 12.5, color: C.text2 }}>
                    {m.ch} · do: {m.to}
                  </div>
                  <div style={{ fontSize: 14.5, marginTop: 6, lineHeight: 1.5 }}>{m.text}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
                    <Btn small variant="outlined" on={() => set({ aiLeft: s.aiLeft.filter((x) => x !== i) })}>
                      Odrzuć
                    </Btn>
                    <Btn small icon="Send" on={() => set({ aiLeft: s.aiLeft.filter((x) => x !== i), toast: `Wysłano: ${m.to}` })}>
                      Wyślij
                    </Btn>
                  </div>
                </div>
              ) : null,
            )}
          </div>
        </div>
      )}
    </>
  )
}

/** Czy w nowych ekranach widać planszę „nie ma w podglądzie” (do wyśrodkowania widoku na telefonie). */
export const moreMissing = (s: Sys) =>
  s.nav === 2
    ? false
    : s.nav === 3
      ? s.setTab === 3 || s.setTab === 4
      : s.nav === 8
        ? [1, 6, 7].includes(s.mktTab) || (s.mktTab === 2 && s.metaView === 4)
        : s.nav === 0
          ? s.student === null && s.stuView !== 0
          : s.nav === 6
            ? s.trTab === 3
            : false
