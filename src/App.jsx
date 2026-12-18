import { useMemo, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import StatsBar from './components/StatsBar';
import { useTasks } from './hooks/useTasks';
import { filterTasks, getStats, sortTasks } from './lib/tasks';

const APP_STATUS = import.meta.env.VITE_APP_STATUS || 'development';

export default function App() {
  const { tasks, addTask, toggle, remove } = useTasks();
  const [filter, setFilter] = useState('all');
  const visible = useMemo(() => sortTasks(filterTasks(tasks, filter)), [tasks, filter]);
  const stats = useMemo(() => getStats(tasks), [tasks]);

  return (
    <div className="app">
      <header>
        <h1>UniDone</h1>
        <p className="subtitle">Трекер студентських завдань</p>
      </header>
      <main>
        <TaskForm onAdd={addTask} />
        <StatsBar stats={stats} />
        <Filters value={filter} onChange={setFilter} />
        <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
      </main>
      <footer>
        <span className={`env-badge env-${APP_STATUS}`} data-testid="env-status">
          Режим: {APP_STATUS}
        </span>
        <span>v{import.meta.env.VITE_APP_VERSION || '0.1.0'}</span>
      </footer>
    </div>
  );
}
