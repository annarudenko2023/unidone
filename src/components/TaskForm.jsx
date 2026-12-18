import { useState } from 'react';
import { CATEGORIES, PRIORITIES, validateTitle } from '../lib/tasks';

const PRIORITY_LABELS = { low: 'Низький', medium: 'Середній', high: 'Високий' };
const CATEGORY_LABELS = { study: 'Навчання', work: 'Робота', personal: 'Особисте' };

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('study');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateTitle(title);
    if (validationError) {
      setError(validationError);
      return;
    }
    onAdd({ title, priority, category, deadline: deadline || null });
    setTitle('');
    setDeadline('');
    setError(null);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} aria-label="Нове завдання">
      <input
        type="text"
        placeholder="Що потрібно зробити?"
        aria-label="Назва завдання"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select aria-label="Пріоритет" value={priority} onChange={(e) => setPriority(e.target.value)}>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {PRIORITY_LABELS[p]}
          </option>
        ))}
      </select>
      <select aria-label="Категорія" value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {CATEGORY_LABELS[c]}
          </option>
        ))}
      </select>
      <input type="date" aria-label="Дедлайн" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      <button type="submit" id="add-task-btn">
        Додати завдання
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export { PRIORITY_LABELS, CATEGORY_LABELS };
