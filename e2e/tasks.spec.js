import { test, expect } from '@playwright/test';

test.describe('Критичний шлях користувача', () => {
  test('створення, виконання та збереження завдання', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'UniDone' })).toBeVisible();
    await expect(page.getByTestId('env-status')).toHaveText('Режим: production');

    await page.getByLabel('Назва завдання').fill('Здати лабораторну №2');
    await page.getByLabel('Пріоритет').selectOption('high');
    await page.getByRole('button', { name: 'Додати завдання' }).click();

    const item = page.getByTestId('task-item').filter({ hasText: 'Здати лабораторну №2' });
    await expect(item).toBeVisible();
    await expect(item).toContainText('Високий');
    await page.screenshot({ path: 'test-results/e2e-1-task-added.png', fullPage: true });

    await page.getByLabel('Виконано: Здати лабораторну №2').check();
    await expect(page.getByTestId('stats')).toContainText('Виконано 1 з 1');
    await expect(page.getByTestId('stats')).toContainText('100%');

    await page.reload();
    await expect(item).toBeVisible();
    await page.screenshot({ path: 'test-results/e2e-2-after-reload.png', fullPage: true });
  });

  test('валідація порожньої назви', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Додати завдання' }).click();
    await expect(page.getByRole('alert')).toContainText('не може бути порожньою');
    await expect(page.getByTestId('task-item')).toHaveCount(0);
  });
});
