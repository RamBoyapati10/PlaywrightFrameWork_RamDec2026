import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/'); }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
    await expect(this.page.locator('header .logo')).toBeVisible();
  }

  async openProducts(): Promise<void> { await this.page.getByRole('link', { name: 'Products' }).click(); }
  async openLogin(): Promise<void> { await this.page.getByRole('link', { name: 'Signup / Login' }).click(); }
  async openCart(): Promise<void> { await this.page.getByRole('link', { name: 'Cart' }).click(); }
  async openTestCases(): Promise<void> { await this.page.getByRole('link', { name: 'Test Cases', exact: true }).click(); }
  async openContact(): Promise<void> { await this.page.getByRole('link', { name: 'Contact us' }).click(); }

  async subscribe(email: string): Promise<void> {
    await this.scrollToBottom();
    await this.page.getByPlaceholder('Your email address').fill(email);
    await this.page.locator('#subscribe').click();
  }
}
