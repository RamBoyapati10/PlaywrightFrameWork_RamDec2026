import { test as setup, expect } from '@playwright/test';
import { hasPrimaryCredentials, env } from '../utils/envManager';

setup('authenticate supplied test account', async ({ page }) => {
  if (!hasPrimaryCredentials()) {
    setup.skip();
  }
  await page.goto(`${env.baseUrl}/login`);
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill(env.testUserEmail);
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Password').fill(env.testUserPassword);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText(/Logged in as/)).toBeVisible();
  await page.context().storageState({ path: 'playwright/.auth/auth.json' });
});
