import { useEffect, useState } from 'react';
import { createTask, deleteTask, toggleTask } from '../lib/tasks';
import { loadTasks, saveTasks } from '../lib/storage';

export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(data) {
    const task = createTask(data);
    setTasks((prev) => [...prev, task]);
    return task;
  }

  function toggle(id) {
    setTasks((prev) => toggleTask(prev, id));
  }

  function remove(id) {
    setTasks((prev) => deleteTask(prev, id));
  }

  return { tasks, addTask, toggle, remove };
}
