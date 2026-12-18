// Обгортка над PostHog (Лаба 5). Якщо ключа немає — аналітика вимкнена (no-op).
import posthog from 'posthog-js';

let enabled = false;

export function initAnalytics(env = import.meta.env) {
  const key = env.VITE_POSTHOG_KEY;
  if (!key) return false;
  posthog.init(key, {
    api_host: env.VITE_POSTHOG_HOST || '/ingest', // first-party проксі через vercel.json (обхід AdBlock)
    ui_host: 'https://eu.posthog.com',
    person_profiles: 'identified_only',
    session_recording: { maskAllInputs: true }, // маскування введених даних (PII)
  });
  enabled = true;
  return true;
}

export function track(event, properties = {}) {
  if (!enabled) return;
  posthog.capture(event, properties);
}

export function identify(user) {
  if (!enabled) return;
  if (user) posthog.identify(user.id, { email: user.email, segment: user.segment });
  else posthog.reset();
}

export function onFlags(callback) {
  if (!enabled) {
    callback(() => false);
    return;
  }
  posthog.onFeatureFlags(() => callback((flag) => Boolean(posthog.isFeatureEnabled(flag))));
}

// Для тестів
export function _resetAnalytics() {
  enabled = false;
}
