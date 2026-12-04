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
 * Landing v2 (podgląd pod /v2). Styl: viktor.com, komponenty: 21st.dev w wersjach z LANDING_HUB,
 * treść: zasady marki z LANDING_HUB/brands/mozart-way/brand.json (bez opinii i liczb o klientach).
 * Nie jest podpięty pod stronę główną.
 */
export default function EducationV2() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Mozart Way | Szkolenia i doradztwo AI dla edukacji';

    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);

    return () => {
      document.title = prevTitle;
      document.head.removeChild(robots);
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
