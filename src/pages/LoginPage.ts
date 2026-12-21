import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/login'); }

  async enterCredentials(email: string, password: string): Promise<void> {
    const form = this.page.locator('form[action="/login"]');
    await form.getByPlaceholder('Email Address').fill(email);
    await form.getByPlaceholder('Password').fill(password);
  }

  async submit(): Promise<void> {
    await this.page.locator('form[action="/login"]')
      .getByRole('button', { name: 'Login' })
      .click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.enterCredentials(email, password);
    await this.submit();
  }

  async expectLoggedIn(name?: string): Promise<void> {
    await expect(this.page.getByText(/Logged in as/)).toBeVisible();
    if (name) await expect(this.page.getByText(name, { exact: false })).toBeVisible();
  }

  async expectLoginError(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.page.locator('form[action="/login"]')).toBeVisible();
    await expect(this.page.getByText(/Logged in as/)).not.toBeVisible();
  }

  async logout(): Promise<void> { await this.page.getByRole('link', { name: 'Logout' }).click(); }
}
