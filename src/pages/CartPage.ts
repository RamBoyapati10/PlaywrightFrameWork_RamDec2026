import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/view_cart'); }

  async expectItemCount(minimum = 1): Promise<void> {
    expect(await this.page.locator('#cart_info_table tbody tr').count()).toBeGreaterThanOrEqual(minimum);
  }

  async removeFirstItem(): Promise<void> {
    await this.page.locator('tbody tr .cart_delete a').first().click();
  }

  async proceedToCheckout(): Promise<void> { await this.page.getByText('Proceed To Checkout').click(); }
}
