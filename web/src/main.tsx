import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { initLocale } from './i18n';
import './styles/app.css';

// El idioma se resuelve antes de pintar nada: ni un parpadeo en español para quien no lo habla.
void initLocale().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
