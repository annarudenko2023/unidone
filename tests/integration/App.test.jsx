import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

vi.mock('../../src/lib/monitoring', () => ({ identifyUser: vi.fn() }));
vi.mock('../../src/lib/analytics', () => ({
  track: vi.fn(),
  identify: vi.fn(),
  onFlags: (cb) => cb((flag) => flag === 'show-urgent-filter'),
}));

import App from '../../src/App';
import { track } from '../../src/lib/analytics';
import { identifyUser } from '../../src/lib/monitoring';

async function addTask(user, title, priority) {
  await user.type(screen.getByLabelText('Назва завдання'), title);
  if (priority) await user.selectOptions(screen.getByLabelText('Пріоритет'), priority);
  await user.click(screen.getByRole('button', { name: 'Додати завдання' }));
}

describe('App (інтеграція компонентів, хука, логіки та localStorage)', () => {
  it('додає завдання, показує його і зберігає в localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, 'Підготувати звіт', 'high');

    expect(screen.getByText('Підготувати звіт')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('unidone.tasks'))).toHaveLength(1);
    expect(track).toHaveBeenCalledWith('task_created', expect.objectContaining({ priority: 'high' }));
  });

  it('показує помилку валідації для порожньої назви', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Додати завдання' }));
    expect(screen.getByRole('alert')).toHaveTextContent('не може бути порожньою');
  });

  it('позначає виконаним, фільтрує і видаляє', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, 'Перше');
    await addTask(user, 'Друге', 'high');

    await user.click(screen.getByLabelText('Виконано: Перше'));
    expect(screen.getByTestId('stats')).toHaveTextContent('Виконано 1 з 2');

    await user.click(screen.getByRole('button', { name: 'Виконані' }));
    expect(screen.getAllByTestId('task-item')).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Лише термінові' }));
    expect(within(screen.getByRole('list')).getByText('Друге')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Усі' }));
    await user.click(screen.getByLabelText('Видалити: Друге'));
    expect(screen.queryByText('Друге')).not.toBeInTheDocument();
    expect(track).toHaveBeenCalledWith('task_deleted', expect.any(Object));
  });

  it('відновлює завдання з localStorage після перезавантаження', () => {
    localStorage.setItem(
      'unidone.tasks',
      JSON.stringify([
        { id: '1', title: 'Збережене', priority: 'low', category: 'work', completed: false, createdAt: 1 },
      ]),
    );
    render(<App />);
    expect(screen.getByText('Збережене')).toBeInTheDocument();
  });

  it('передає контекст користувача в Sentry при вході та очищає при виході', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Увійти (демо)' }));
    expect(identifyUser).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'student-pp27-01' }));
    await user.click(screen.getByRole('button', { name: 'Вийти' }));
    expect(identifyUser).toHaveBeenLastCalledWith(null);
  });
});
