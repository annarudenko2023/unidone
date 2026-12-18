import { useMemo, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import { useTasks } from './hooks/useTasks';
import { filterTasks, sortTasks } from './lib/tasks';

export default function App() {
  const { tasks, addTask, toggle, remove } = useTasks();
  const [filter, setFilter] = useState('all');
  const visible = useMemo(() => sortTasks(filterTasks(tasks, filter)), [tasks, filter]);

  return (
    <div className="app">
      <header>
        <h1>UniDone</h1>
        <p className="subtitle">Студентський список справ</p>
      </header>
      <main>
        <TaskForm onAdd={addTask} />
        <Filters value={filter} onChange={setFilter} />
        <TaskList tasks={visible} onToggle={toggle} onDelete={remove} />
      </main>
    </div>
  );
}
