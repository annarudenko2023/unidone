import { useEffect, useState } from 'react';
import { createTask, deleteTask, toggleTask } from '../lib/tasks';
import { loadTasks, saveTasks } from '../lib/storage';
import { track } from '../lib/analytics';

export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(data) {
    const task = createTask(data);
    setTasks((prev) => [...prev, task]);
    track('task_created', { priority: task.priority, category: task.category, has_deadline: Boolean(task.deadline) });
    return task;
  }

  function toggle(id) {
    const task = tasks.find((t) => t.id === id);
    if (task && !task.completed) {
      track('task_completed', {
        time_to_complete_seconds: Math.round((Date.now() - task.createdAt) / 1000),
        priority: task.priority,
      });
    }
    setTasks((prev) => toggleTask(prev, id));
  }

  function remove(id) {
    const task = tasks.find((t) => t.id === id);
    track('task_deleted', { was_completed: Boolean(task?.completed), priority: task?.priority });
    setTasks((prev) => deleteTask(prev, id));
  }

  return { tasks, addTask, toggle, remove };
}
