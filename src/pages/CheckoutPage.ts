import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  constructor(page: Page) { super(page); }

  async verifyAddressAndOrder(): Promise<void> {
    await expect(this.page.getByText('Address Details')).toBeVisible();
    await expect(this.page.getByText('Review Your Order')).toBeVisible();
  }

  async placeSyntheticOrder(): Promise<void> {
    await this.page.locator('textarea[name="message"]').fill('Automated practice order');
    await this.page.getByRole('link', { name: 'Place Order' }).click();
    await this.page.locator('[name="name_on_card"]').fill('QA Automation');
    await this.page.locator('[name="card_number"]').fill('4111111111111111');
    await this.page.locator('[name="cvc"]').fill('123');
    await this.page.locator('[name="expiry_month"]').fill('12');
    await this.page.locator('[name="expiry_year"]').fill('2030');
    await this.page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
  }

  async expectConfirmation(): Promise<void> { await expect(this.page.getByText(/Order Placed!/)).toBeVisible(); }
}
