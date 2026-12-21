import { createRoot } from 'react-dom/client';
import './styles/about.css';
import { AboutPage } from './about/AboutPage';

createRoot(document.getElementById('about-root')!).render(<AboutPage />);
