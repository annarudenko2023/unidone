import { describe, it, expect, vi } from 'vitest';
import { loadTasks, saveTasks, STORAGE_KEY } from '../../src/lib/storage';

// Fake-сховище в пам'яті замість реального localStorage
function createFakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: vi.fn((key) => (key in data ? data[key] : null)),
    setItem: vi.fn((key, value) => {
      data[key] = value;
    }),
  };
}

describe('storage', () => {
  it('повертає порожній масив, якщо даних немає', () => {
    expect(loadTasks(createFakeStorage())).toEqual([]);
  });

  it('зберігає і завантажує завдання', () => {
    const storage = createFakeStorage();
    saveTasks([{ id: '1', title: 'A' }], storage);
    expect(storage.setItem).toHaveBeenCalledWith(STORAGE_KEY, '[{"id":"1","title":"A"}]');
    expect(loadTasks(storage)).toEqual([{ id: '1', title: 'A' }]);
  });

  it('не падає на пошкодженому JSON', () => {
    expect(loadTasks(createFakeStorage({ [STORAGE_KEY]: '{broken' }))).toEqual([]);
  });

  it('ігнорує дані, що не є масивом', () => {
    expect(loadTasks(createFakeStorage({ [STORAGE_KEY]: '{"a":1}' }))).toEqual([]);
  });
});
