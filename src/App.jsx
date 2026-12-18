import { useEffect, useMemo, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import StatsBar from './components/StatsBar';
import ErrorTrigger from './components/ErrorTrigger';
import UserBadge from './components/UserBadge';
import { useTasks } from './hooks/useTasks';
import { countOverdue, filterTasks, getStats, sortTasks } from './lib/tasks';
import { onFlags } from './lib/analytics';

const APP_STATUS = import.meta.env.VITE_APP_STATUS || 'development';
const SHOW_DEBUG = import.meta.env.VITE_SHOW_DEBUG === 'true';

export default function App() {
  const { tasks, addTask, toggle, remove } = useTasks();
  const [filter, setFilter] = useState('all');
  const [showUrgent, setShowUrgent] = useState(false);

  useEffect(() => {
    // Feature flag з PostHog: show-urgent-filter
    onFlags((isEnabled) => setShowUrgent(isEnabled('show-urgent-filter')));
  }, []);

  const visible = useMemo(() => sortTasks(filterTasks(tasks, filter)), [tasks, filter]);
  const stats = useMemo(() => getStats(tasks), [tasks]);

  return (
    <div className="app">
      <header>
        <div className="header-row">
          <h1>UniDone</h1>
          <UserBadge />
        </div>
        <p className="subtitle">Трекер студентських завдань</p>
      </header>
      <main>
        <TaskForm onAdd={addTask} />
        <StatsBar stats={stats} overdue={countOverdue(tasks)} />
        <Filters value={filter} onChange={setFilter} showUrgent={showUrgent} />
        <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
      </main>
      <footer>
        <span className={`env-badge env-${APP_STATUS}`} data-testid="env-status">
          Режим: {APP_STATUS}
        </span>
        <span>v{import.meta.env.VITE_APP_VERSION || '0.1.0'}</span>
        {SHOW_DEBUG && <ErrorTrigger />}
      </footer>
    </div>
  );
}
