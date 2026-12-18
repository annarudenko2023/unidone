import { isOverdue } from '../lib/tasks';
import { CATEGORY_LABELS, PRIORITY_LABELS } from './TaskForm';

export default function TaskItem({ task, onToggle, onDelete }) {
  const overdue = isOverdue(task);
  return (
    <li className={`task-item priority-${task.priority} ${task.completed ? 'done' : ''}`} data-testid="task-item">
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Виконано: ${task.title}`}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <span className="tag">{PRIORITY_LABELS[task.priority]}</span>
      <span className="tag tag-muted">{CATEGORY_LABELS[task.category]}</span>
      {task.deadline && <span className={`deadline ${overdue ? 'overdue' : ''}`}>до {task.deadline}</span>}
      <button className="delete-btn" onClick={() => onDelete(task.id)} aria-label={`Видалити: ${task.title}`}>
        ✕
      </button>
    </li>
  );
}
