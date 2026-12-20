import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  constructor(page: Page) { super(page); }

  async verifyDetails(): Promise<void> {
    await expect(this.page.locator('.product-information h2')).toBeVisible();
    await expect(this.page.locator('.product-information')).toContainText(/Rs\./);
    await expect(this.page.locator('.product-information')).toContainText(/In Stock|Availability/);
  }

  async setQuantity(quantity: number): Promise<void> { await this.page.locator('#quantity').fill(String(quantity)); }
  async addToCart(): Promise<void> { await this.page.getByRole('button', { name: /Add to cart/i }).click(); }
}
