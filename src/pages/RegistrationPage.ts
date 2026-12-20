import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/login'); }

  async startRegistration(name: string, email: string): Promise<void> {
    await this.page.getByPlaceholder('Name').fill(name);
    await this.page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(email);
    await this.page.getByRole('button', { name: 'Signup' }).click();
  }

  async completeRegistration(password: string): Promise<void> {
    await this.page.locator('#id_gender1').check();
    await this.page.locator('#password').fill(password);
    await this.page.locator('#first_name').fill('QA');
    await this.page.locator('#last_name').fill('Automation');
    await this.page.locator('#address1').fill('123 Test Street');
    await this.page.locator('#country').selectOption('United States');
    await this.page.locator('#state').fill('California');
    await this.page.locator('#city').fill('Los Angeles');
    await this.page.locator('#zipcode').fill('90001');
    await this.page.locator('#mobile_number').fill('1234567890');
    await this.page.getByRole('button', { name: 'Create Account' }).click();
  }

  async expectAccountCreated(): Promise<void> { await expect(this.page.getByText('Account Created!')).toBeVisible(); }
  async expectExistingEmailError(): Promise<void> { await expect(this.page.getByText(/email address already exist/i)).toBeVisible(); }
}
