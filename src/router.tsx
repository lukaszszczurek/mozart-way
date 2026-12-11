import { createBrowserRouter } from 'react-router-dom';
import { getFeatured } from './lib/site-config';
import Home from './pages/Home';
import HomePage from './pages/HomePage';
import WebDev from './pages/WebDev';
import Education from './pages/Education';
import Mastermode from './pages/Mastermode';
import MozartAdsPage from './pages/mozart-ads/MozartAdsPage';
import Resume from './pages/Resume';
import SalesResume from './pages/SalesResume';
import TechResume from './pages/TechResume';
import Demo from './pages/Demo';
import EducationV2 from './pages/EducationV2';
import Szkolenia from './pages/Szkolenia';

/**
 * Page registry. Add new service landings here as Dr Strange generates them.
 * The key is the URL slug (without leading slash), the value is the page component.
 */
const pageMap: Record<string, React.ComponentType> = {
  'strony-www': WebDev,
  'education': Education,
  'education-v2': EducationV2,
  'mastermode': Mastermode,
  'mozart-ads': MozartAdsPage,
  'home-minimal': Home,
  // Dr Strange adds new entries here when mode=add-to-mozartway
};

const featured = getFeatured();
const FeaturedComponent = featured && pageMap[featured] ? pageMap[featured] : null;

export const router = createBrowserRouter([
  {
    path: '/',
    element: FeaturedComponent ? <FeaturedComponent /> : <HomePage />,
  },
  {
    path: '/strony-www',
    element: <WebDev />,
  },
  {
    // Nowy landing (styl viktor.com); od 5.12.2026 także strona główna (site.config.json).
    path: '/v2',
    element: <EducationV2 />,
  },
  {
    // Szkolenia i doradztwo; adres w profilu dostawcy w Bazie Usług Rozwojowych (9.12.2026).
    path: '/szkolenia',
    element: <Szkolenia />,
  },
  {
    path: '/education',
    element: <Education />,
  },
  {
    path: '/demo',
    element: <Demo />,
  },
  {
    path: '/mastermode',
    element: <Mastermode />,
  },
  {
    path: '/mozart-ads',
    element: <MozartAdsPage />,
  },
  {
    path: '/resume',
    element: <Resume />,
  },
  {
    path: '/salesresume',
    element: <SalesResume />,
  },
  {
    path: '/techresume',
    element: <TechResume />,
  },
  // Dr Strange adds routes for new landings here
]);
