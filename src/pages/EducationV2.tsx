import { useEffect } from 'react';
import '../components/edu-v2/edu-v2.css';
import Nav from '../components/edu-v2/Nav';
import TopHero from '../components/edu-v2/TopHero';
import Services from '../components/edu-v2/Services';
import Hero from '../components/edu-v2/Hero';
import { Band, Founder, Why } from '../components/edu-v2/Proof';
import Compare from '../components/edu-v2/Compare';
import Numbers from '../components/edu-v2/Numbers';
import { Fit, Steps } from '../components/edu-v2/Path';
import { Closing, Faq } from '../components/edu-v2/Closing';

/**
 * Landing v2: strona główna mozartway.com od 5.12.2026 (featured „education-v2” w site.config.json), także pod /v2. Styl: viktor.com, komponenty: 21st.dev w wersjach z LANDING_HUB,
 * treść: zasady marki z LANDING_HUB/brands/mozart-way/brand.json (bez opinii i liczb o klientach).
 */
export default function EducationV2() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'mozart_way | Szkolenia i doradztwo AI dla placówek edukacyjnych';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="mwv2">
      <Nav />
      <main>
        <TopHero />
        <Services />
        <Hero />
        <Band />
        <Founder />
        <Why />
        <Compare />
        <Numbers />
        <Steps />
        <Fit />
        <Faq />
      </main>
      <Closing />
    </div>
  );
}
