import { describe, it, expect, vi } from 'vitest';
import {
  createTask,
  deleteTask,
  filterTasks,
  getStats,
  isOverdue,
  countOverdue,
  sortTasks,
  toggleTask,
  validateTitle,
  generateId,
  MAX_TITLE_LENGTH,
} from '../../src/lib/tasks';

// Stub-генератори: жорстко задані відповіді замість випадкових id і поточного часу
const deps = (id = 'id-1', time = 1000) => ({ idGenerator: () => id, now: () => time });

const sample = () => [
  { ...createTask({ title: 'Лаба 1', priority: 'low' }, deps('a', 1)) },
  { ...createTask({ title: 'Курсова', priority: 'high' }, deps('b', 2)) },
  { ...createTask({ title: 'Звіт', priority: 'medium' }, deps('c', 3)), completed: true },
];

describe('validateTitle', () => {
  it('повертає помилку для порожньої назви або пробілів', () => {
    expect(validateTitle('')).toMatch(/порожньою/);
    expect(validateTitle('   ')).toMatch(/порожньою/);
    expect(validateTitle(undefined)).toMatch(/порожньою/);
  });

  it('повертає помилку для занадто довгої назви', () => {
    expect(validateTitle('a'.repeat(MAX_TITLE_LENGTH + 1))).toMatch(/довшою/);
  });

  it('повертає null для коректної назви', () => {
    expect(validateTitle('Здати лабу')).toBeNull();
  });
});

describe('createTask', () => {
  it('створює завдання з обрізаною назвою та значеннями за замовчуванням', () => {
    const task = createTask({ title: '  Прочитати лекцію  ' }, deps('x', 500));
    expect(task).toEqual({
      id: 'x',
      title: 'Прочитати лекцію',
      priority: 'medium',
      category: 'study',
      deadline: null,
      completed: false,
      createdAt: 500,
      completedAt: null,
    });
  });

  it('кидає помилку для некоректних даних', () => {
    expect(() => createTask({ title: '' }, deps())).toThrow(/порожньою/);
    expect(() => createTask({ title: 'A', priority: 'urgent' }, deps())).toThrow(/пріоритет/);
    expect(() => createTask({ title: 'A', category: 'sport' }, deps())).toThrow(/категорія/);
  });

  it('викликає генератор id рівно один раз (mock)', () => {
    const idGenerator = vi.fn(() => 'mocked-id');
    const task = createTask({ title: 'Тест' }, { idGenerator, now: () => 0 });
    expect(idGenerator).toHaveBeenCalledTimes(1);
    expect(task.id).toBe('mocked-id');
  });
});

describe('toggleTask / deleteTask', () => {
  it('позначає завдання виконаним і фіксує час, а повторний виклик скасовує', () => {
    const tasks = sample();
    const done = toggleTask(tasks, 'a', () => 9999);
    expect(done.find((t) => t.id === 'a')).toMatchObject({ completed: true, completedAt: 9999 });
    const undone = toggleTask(done, 'a');
    expect(undone.find((t) => t.id === 'a')).toMatchObject({ completed: false, completedAt: null });
  });

  it('не змінює вихідний масив (immutability)', () => {
    const tasks = sample();
    toggleTask(tasks, 'a');
    expect(tasks[0].completed).toBe(false);
  });

  it('видаляє лише завдання з вказаним id', () => {
    const result = deleteTask(sample(), 'b');
    expect(result.map((t) => t.id)).toEqual(['a', 'c']);
  });
});

describe('filterTasks', () => {
  it.each([
    ['all', ['a', 'b', 'c']],
    ['active', ['a', 'b']],
    ['completed', ['c']],
    ['urgent', ['b']],
  ])('фільтр "%s"', (filter, ids) => {
    expect(filterTasks(sample(), filter).map((t) => t.id)).toEqual(ids);
  });

  it('кидає помилку для невідомого фільтра', () => {
    expect(() => filterTasks(sample(), 'archived')).toThrow();
  });
});

describe('sortTasks', () => {
  it('ставить невиконані вгору та сортує їх за пріоритетом', () => {
    expect(sortTasks(sample()).map((t) => t.id)).toEqual(['b', 'a', 'c']);
  });

  it('при однаковому пріоритеті сортує за датою створення', () => {
    const tasks = [createTask({ title: 'Друге' }, deps('2', 20)), createTask({ title: 'Перше' }, deps('1', 10))];
    expect(sortTasks(tasks).map((t) => t.id)).toEqual(['1', '2']);
  });
});

describe('getStats', () => {
  it('рахує прогрес', () => {
    expect(getStats(sample())).toEqual({ total: 3, done: 1, active: 2, progress: 33 });
  });

  it('повертає 0% для порожнього списку (без ділення на нуль)', () => {
    expect(getStats([]).progress).toBe(0);
  });
});

describe('isOverdue', () => {
  const today = new Date('2026-12-18T10:00:00Z');
  it('визначає прострочене завдання', () => {
    expect(isOverdue({ deadline: '2026-12-01', completed: false }, today)).toBe(true);
    expect(isOverdue({ deadline: '2026-12-25', completed: false }, today)).toBe(false);
  });
  it('виконане або без дедлайну не вважається простроченим', () => {
    expect(isOverdue({ deadline: '2026-12-01', completed: true }, today)).toBe(false);
    expect(isOverdue({ deadline: null, completed: false }, today)).toBe(false);
  });
});

describe('generateId', () => {
  it('використовує crypto.randomUUID, якщо він є', () => {
    expect(generateId({ randomUUID: () => 'uuid-1' })).toBe('uuid-1');
  });
  it('має запасний варіант для старих браузерів без randomUUID', () => {
    const id = generateId({});
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(8);
    expect(generateId(undefined)).not.toBe(id);
  });
});

describe('countOverdue', () => {
  it('рахує лише невиконані прострочені завдання', () => {
    const today = new Date('2026-12-18T10:00:00Z');
    const tasks = [
      { deadline: '2026-12-01', completed: false },
      { deadline: '2026-12-01', completed: true },
      { deadline: '2026-12-30', completed: false },
      { deadline: null, completed: false },
    ];
    expect(countOverdue(tasks, today)).toBe(1);
  });
});
