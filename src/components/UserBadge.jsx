import { useEffect, useState } from 'react';
import { identifyUser } from '../lib/monitoring';
import { identify } from '../lib/analytics';

const USER_KEY = 'unidone.user';

// Демонстраційна авторизація для Лаби 6: передає контекст користувача в Sentry і PostHog.
const DEMO_USER = {
  id: 'student-pp27-01',
  email: import.meta.env.VITE_DEMO_EMAIL || 'student@example.com',
  segment: 'student',
};

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export default function UserBadge() {
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    identifyUser(user); // Sentry.setUser(user) або Sentry.setUser(null) при виході
    identify(user);
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  return user ? (
    <span className="user-badge">
      {user.email}
      <button onClick={() => setUser(null)}>Вийти</button>
    </span>
  ) : (
    <button className="login-btn" onClick={() => setUser(DEMO_USER)}>
      Увійти (демо)
    </button>
  );
}
