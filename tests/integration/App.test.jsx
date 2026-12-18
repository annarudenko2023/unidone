import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from '../../src/App';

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
    expect(within(screen.getByRole('list')).getByText('Перше')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Усі' }));
    await user.click(screen.getByLabelText('Видалити: Друге'));
    expect(screen.queryByText('Друге')).not.toBeInTheDocument();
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
});
