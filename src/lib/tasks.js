// Бізнес-логіка UniDone: чисті функції без побічних ефектів.

export const PRIORITIES = ['low', 'medium', 'high'];
export const CATEGORIES = ['study', 'work', 'personal'];
export const MAX_TITLE_LENGTH = 120;

const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

/** Генерує id; crypto.randomUUID немає в Safari < 15.4 та поза HTTPS. */
export function generateId(cryptoApi = globalThis.crypto) {
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') return cryptoApi.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Перевіряє назву завдання. Повертає текст помилки або null. */
export function validateTitle(title) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    return 'Назва завдання не може бути порожньою';
  }
  if (title.trim().length > MAX_TITLE_LENGTH) {
    return `Назва не може бути довшою за ${MAX_TITLE_LENGTH} символів`;
  }
  return null;
}

/** Створює нове завдання. idGenerator і now можна підмінити в тестах. */
export function createTask(
  { title, priority = 'medium', category = 'study', deadline = null },
  { idGenerator = () => generateId(), now = () => Date.now() } = {},
) {
  const error = validateTitle(title);
  if (error) throw new Error(error);
  if (!PRIORITIES.includes(priority)) throw new Error(`Невідомий пріоритет: ${priority}`);
  if (!CATEGORIES.includes(category)) throw new Error(`Невідома категорія: ${category}`);

  return {
    id: idGenerator(),
    title: title.trim(),
    priority,
    category,
    deadline,
    completed: false,
    createdAt: now(),
    completedAt: null,
  };
}

/** Перемикає стан виконання завдання з вказаним id. */
export function toggleTask(tasks, id, now = () => Date.now()) {
  return tasks.map((task) => {
    if (task.id !== id) return task;
    const completed = !task.completed;
    return { ...task, completed, completedAt: completed ? now() : null };
  });
}

/** Видаляє завдання за id. */
export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

/** Фільтрує список: all | active | completed | urgent. */
export function filterTasks(tasks, filter = 'all') {
  switch (filter) {
    case 'active':
      return tasks.filter((t) => !t.completed);
    case 'completed':
      return tasks.filter((t) => t.completed);
    case 'urgent':
      return tasks.filter((t) => !t.completed && t.priority === 'high');
    case 'all':
      return tasks;
    default:
      throw new Error(`Невідомий фільтр: ${filter}`);
  }
}

/** Сортує: спочатку невиконані, далі за пріоритетом, далі за датою створення. */
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const byPriority = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    if (byPriority !== 0) return byPriority;
    return a.createdAt - b.createdAt;
  });
}

/** Статистика для лічильника в інтерфейсі. */
export function getStats(tasks) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  return {
    total,
    done,
    active: total - done,
    progress: total === 0 ? 0 : Math.round(((total - done) / total) * 100),
  };
}

/** Чи прострочене завдання (дедлайн у форматі YYYY-MM-DD). */
export function isOverdue(task, today = new Date()) {
  if (!task.deadline || task.completed) return false;
  const todayStr = today.toISOString().slice(0, 10);
  return task.deadline < todayStr;
}

/** Кількість прострочених завдань. */
export function countOverdue(tasks, today = new Date()) {
  return tasks.filter((task) => isOverdue(task, today)).length;
}
