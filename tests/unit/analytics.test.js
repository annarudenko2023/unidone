import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock бібліотеки PostHog: перевіряємо поведінку (які виклики зроблено), а не мережу
vi.mock('posthog-js', () => ({
  default: {
    init: vi.fn(),
    capture: vi.fn(),
    onFeatureFlags: vi.fn((cb) => cb()),
    isFeatureEnabled: vi.fn((flag) => flag === 'show-urgent-filter'),
  },
}));

import posthog from 'posthog-js';
import { initAnalytics, track, onFlags, _resetAnalytics } from '../../src/lib/analytics';

describe('analytics', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    _resetAnalytics();
  });

  it('не ініціалізує PostHog без ключа і не відправляє події', () => {
    expect(initAnalytics({})).toBe(false);
    track('task_created');
    expect(posthog.init).not.toHaveBeenCalled();
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('ініціалізує PostHog з маскуванням полів і відправляє події', () => {
    initAnalytics({ VITE_POSTHOG_KEY: 'phc_test' });
    expect(posthog.init).toHaveBeenCalledWith(
      'phc_test',
      expect.objectContaining({ session_recording: { maskAllInputs: true } }),
    );
    track('task_created', { priority: 'high' });
    expect(posthog.capture).toHaveBeenCalledWith('task_created', { priority: 'high' });
  });

  it('повертає стан feature flag', () => {
    initAnalytics({ VITE_POSTHOG_KEY: 'phc_test' });
    const cb = vi.fn();
    onFlags(cb);
    const isEnabled = cb.mock.calls[0][0];
    expect(isEnabled('show-urgent-filter')).toBe(true);
    expect(isEnabled('other')).toBe(false);
  });

  it('без PostHog усі прапорці вимкнені', () => {
    const cb = vi.fn();
    onFlags(cb);
    expect(cb.mock.calls[0][0]('show-urgent-filter')).toBe(false);
  });
});
