// Обгортка над Sentry (Лаба 6). Без DSN моніторинг вимкнений.
import * as Sentry from '@sentry/react';

export function initMonitoring(env = import.meta.env) {
  if (!env.VITE_SENTRY_DSN) return false;
  Sentry.init({
    dsn: env.VITE_SENTRY_DSN,
    integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
    tracesSampleRate: env.MODE === 'production' ? 0.2 : 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    environment: env.VITE_APP_STATUS || env.MODE,
    release: env.VITE_APP_VERSION,
  });
  return true;
}

export function identifyUser(user) {
  Sentry.setUser(user); // null — очищення контексту при виході
}

export { Sentry };
