import { useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import StatsBar from './components/StatsBar';
import { useTasks } from './hooks/useTasks';
import { getStats, sortTasks } from './lib/tasks';

export default function App() {
  const { tasks, addTask, toggle, remove } = useTasks();
  const visible = useMemo(() => sortTasks(tasks), [tasks]);
  const stats = useMemo(() => getStats(tasks), [tasks]);

  return (
    <div className="app">
      <header>
        <h1>UniDone</h1>
        <p className="subtitle">Твій навчальний прогрес</p>
      </header>
      <main>
        <TaskForm onAdd={addTask} />
        <StatsBar stats={stats} />
        <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
      </main>
    </div>
  );
}
