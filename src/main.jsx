import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { initAnalytics } from './lib/analytics';
import { initMonitoring, Sentry } from './lib/monitoring';

initMonitoring();
initAnalytics();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Sentry.ErrorBoundary fallback={<p className="crash">Щось пішло не так. Ми вже знаємо про це.</p>}>
      <App />
    </Sentry.ErrorBoundary>
  </StrictMode>,
);
