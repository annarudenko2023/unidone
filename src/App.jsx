import { useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { useTasks } from './hooks/useTasks';
import { sortTasks } from './lib/tasks';

export default function App() {
  const { tasks, addTask, toggle, remove } = useTasks();
  const visible = useMemo(() => sortTasks(tasks), [tasks]);

  return (
    <div className="app">
      <header>
        <h1>UniDone</h1>
        <p className="subtitle">Список завдань</p>
      </header>
      <main>
        <TaskForm onAdd={addTask} />
        <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
      </main>
    </div>
  );
}
