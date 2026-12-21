import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/contact_us'); }

  async submit(name: string, email: string): Promise<void> {
    await this.page.getByPlaceholder('Name').fill(name);
    await this.page.locator('form input[name="email"]').fill(email);
    await this.page.getByPlaceholder('Subject').fill('Automation test');
    await this.page.getByPlaceholder('Your Message Here').fill('Synthetic test message');

    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10_000 })
      .then(async dialog => dialog.accept().catch(() => undefined));

    await this.page.getByRole('button', { name: 'Submit' }).click();
    await dialogPromise;
  }

  async expectSuccess(): Promise<void> {
    await expect(
      this.page.locator('#contact-page .status.alert-success')
    ).toContainText(/Success! Your details have been submitted/i);
  }
}
