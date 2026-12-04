// Podgląd landingu v2 jako jeden plik HTML (bez routera). Buduje go vite.v2.config.ts.
import { createRoot } from 'react-dom/client';
import './index.css';
import EducationV2 from './pages/EducationV2';

createRoot(document.getElementById('root')!).render(<EducationV2 />);
