import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/login'); }

  async login(email: string, password: string): Promise<void> {
    const form = this.page.locator('form[action="/login"]');
    await form.getByPlaceholder('Email Address').fill(email);
    await form.getByPlaceholder('Password').fill(password);
    await form.getByRole('button', { name: 'Login' }).click();
  }

  async expectLoggedIn(name?: string): Promise<void> {
    await expect(this.page.getByText(/Logged in as/)).toBeVisible();
    if (name) await expect(this.page.getByText(name, { exact: false })).toBeVisible();
  }

  async expectLoginError(): Promise<void> {
    await expect(this.page.locator('body')).toContainText(/incorrect|invalid|not found/i);
  }

  async logout(): Promise<void> { await this.page.getByRole('link', { name: 'Logout' }).click(); }
}
