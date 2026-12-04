import { SectionHead, nb } from './primitives'
import DemoWindow from './DemoWindow'

/*
  Pierwszy ekran jak u viktora: komunikat na środku, pod nim szerokie okno z systemem na gradiencie.
  Historia tego miejsca (decyzje właściciela): 25.11.2026 bez rysowanej makiety, duże zdjęcie; 26.11.2026 zdjęcie
  ze stocka; tego samego dnia: bez jego zdjęć na stronie, a w hero grafika w stylu viktora albo dokładna makieta
  z funkcjami systemu; potem: „żeby to było przeklikiwalne”; 27.11.2026: „zrób wszystko w tym stylu graficznym”
  (okno z viktor.com), czyli jasne okno „rozmowa z efektem” (DemoWindow, demoScenes) zamiast ciemnej kopii ekranów.
  Język strony (decyzja właściciela 26.11.2026): prosto i produktowo, „system do zarządzania Twoją placówką
  edukacyjną”. Hasła z kontrastem („Mniej pilnowania. Więcej wieczorów.”, „Bez Twojego pilnowania.”) odrzucił
  jako „bardzo cringe”. Tego samego dnia dodał: sprzedajemy efekt („wakacje, nie bilet lotniczy”), a zamiast
  wyliczać „zapisy, grafik, płatności” piszemy „bieżące obowiązki”. Czyli: prosto, o efekcie, bez poezji.
  4.12.2026 (audyt designu, zgoda właściciela): z dawnego drugiego hero zostaje samo okno demo z nagłówkiem
  w skali sekcji, bez drugiego zestawu przycisków, żeby strona nie „zaczynała się od nowa” po karuzeli.
*/
export default function Hero() {
  return (
    <section id="system" className="hero-bg overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-20 sm:px-8 lg:pb-20 lg:pt-28">
        <SectionHead
          pill="Przykład wdrożenia"
          title={
            <>
              System, na którym działa <span className="grad-text">moja szkoła.</span>
            </>
          }
          lead="Kliknij ekrany systemu. Tak AI przejmuje bieżące obowiązki w szkole korepetycji Sigma Study."
        />
        <div className="mt-12 lg:mt-16">
          <DemoWindow />
          <p className="mt-6 text-center text-sm text-white/90">{nb('Dane w podglądzie są przykładowe.')}</p>
        </div>
      </div>
    </section>
  )
}
