import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/visuals.css';
import './styles/library.css';
import './styles/terminal.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')!).render(<App />);
