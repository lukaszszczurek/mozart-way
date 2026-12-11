import MozartWayLogo from '@/components/education-page/MozartWayLogo'
import { BOOK_HREF, Button } from './primitives'

/*
  Na bazie 21st.dev „Floating Header” (efferd, id 8137), w wersji zaadaptowanej w LANDING_HUB
  (variants/_test-taste/spoldzielnie-v3). Kształt z viktor.com: biały pasek przyklejony do góry,
  zaokrąglony tylko u dołu. Jedna akcja, linki tylko do sekcji tej strony.
*/
const LINKS = [
  { label: 'Oferta', href: '#uslugi' },
  { label: 'Demo', href: '#demo' },
  { label: 'Dlaczego Mozart Way', href: '#dlaczego' },
  { label: 'Jak zacząć', href: '#kroki' },
  { label: 'Pytania', href: '#pytania' },
]

export default function Nav({ links = LINKS }: { links?: { label: string; href: string }[] }) {
  return (
    <div className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 lg:px-10">
      <header className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between rounded-b-[26px] bg-white/95 pl-5 pr-3 shadow-[0_1px_0_0_var(--line),0_12px_30px_-22px_rgba(28,11,87,0.35)] backdrop-blur sm:pl-8 sm:pr-3">
        <a href="#top" aria-label="Mozart Way, początek strony">
          <MozartWayLogo iconSize={30} variant="dark" />
        </a>
        <nav aria-label="Sekcje strony" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[0.9375rem] text-[var(--ink)]/80 transition-colors hover:bg-[var(--cream)] hover:text-[var(--ink)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button href={BOOK_HREF} size="md">
          Umów audyt
        </Button>
      </header>
    </div>
  )
}
