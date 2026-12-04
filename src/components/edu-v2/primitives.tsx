import * as React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Jedyny cel strony: kalendarz rozmowy (40 min, Google Meet). */
export const BOOK_HREF = '/book'
export const EMAIL = 'lukasz.szczurek@mozartway.com'

/** Polska typografia: jednoliterowe słowa (w, i, z, o, a, u) nie zostają na końcu linii. */
export const nb = (s: string) => s.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, '$1$2\u00A0')

/** Mała etykieta nad nagłówkiem sekcji (viktor: jasnofioletowa pigułka, bez wersalików). */
export function Pill({
  children,
  className,
  tone = 'soft',
}: {
  children: React.ReactNode
  className?: string
  tone?: 'soft' | 'onDark'
}) {
  return (
    <p
      className={cn(
        'inline-flex w-fit items-center rounded-full px-3 py-1 text-[0.8125rem] font-medium',
        tone === 'soft' ? 'bg-[var(--violet-soft)] text-[var(--violet-deep)]' : 'bg-white/15 text-white',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function SectionHead({
  pill,
  title,
  lead,
  align = 'center',
  id,
  className,
}: {
  pill?: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'center' | 'left'
  id?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'mx-auto max-w-3xl items-center text-center' : 'max-w-2xl',
        className,
      )}
    >
      {pill && <Pill>{pill}</Pill>}
      <h2 id={id} className="display text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
        {title}
      </h2>
      {lead && (
        <p className="max-w-xl text-[1.0625rem] leading-relaxed text-[var(--muted)]">
          {typeof lead === 'string' ? nb(lead) : lead}
        </p>
      )}
    </div>
  )
}

/** Delikatne wejście sekcji. Startuje 320 px przed ekranem, więc przy szybkim przewijaniu treść już jest. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  // VITE_MW_STILL=1: podgląd w jednym pliku HTML, treść widoczna od razu, bez czekania na przewinięcie.
  if (reduce || import.meta.env.VITE_MW_STILL === '1') return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px 320px 0px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Przycisk-pigułka. Jeden wygląd głównej akcji na całej stronie. */
export function Button({
  href,
  children,
  variant = 'dark',
  size = 'lg',
  arrow = false,
  className,
  ...rest
}: React.ComponentProps<'a'> & {
  variant?: 'dark' | 'outline' | 'white'
  size?: 'md' | 'lg'
  arrow?: boolean
}) {
  const v = {
    dark: 'bg-[var(--ink)] text-white hover:bg-[#1d2233]',
    outline: 'bg-white text-[var(--ink)] ring-1 ring-inset ring-[var(--line)] hover:bg-[var(--cream)]',
    white: 'bg-white text-[var(--ink)] hover:bg-[var(--violet-soft)]',
  }[variant]
  const s = size === 'lg' ? 'h-14 px-8 text-base' : 'h-10 px-5 text-sm'
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-200',
        v,
        s,
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  )
}

/** Oficjalny znak marki jako awatar „systemu” w przykładach. */
export function SystemMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/education/brand/mozart-way-mark-violet.svg"
      alt=""
      width={size}
      height={size}
      className={cn('shrink-0 rounded-[28%]', className)}
      style={{ width: size, height: size }}
      draggable={false}
    />
  )
}

/** Neutralny awatar z inicjałem (bez zdjęć zmyślonych osób). */
export function Initial({ letter, size = 36 }: { letter: string; size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-[28%] bg-[var(--cream)] text-[0.8125rem] font-semibold text-[var(--muted)] ring-1 ring-inset ring-[var(--line)]"
      style={{ width: size, height: size }}
    >
      {letter}
    </span>
  )
}
