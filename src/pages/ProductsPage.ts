import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  constructor(page: Page) { super(page); }

  async open(): Promise<void> { await this.goto('/products'); }

  async search(keyword: string): Promise<void> {
    await this.page.getByPlaceholder('Search Product').fill(keyword);
    await this.page.locator('#submit_search').click();
  }

  async expectSearchResults(minimum = 1): Promise<void> {
    const cards = this.page.locator('.features_items .product-image-wrapper');
    if (minimum === 0) await expect(cards).toHaveCount(0);
    else expect(await cards.count()).toBeGreaterThanOrEqual(minimum);
  }

  async viewFirstProduct(): Promise<void> {
    const link = this.page.locator('.choose a').first();
    const href = await link.getAttribute('href');
    if (!href) throw new Error('First product does not have a product details link');
    await link.click();
    await this.page.waitForLoadState('domcontentloaded');
    if (!/product_details/.test(this.page.url())) await this.page.goto(href);
  }
  async addFirstToCart(): Promise<void> {
    const card = this.page.locator('.product-image-wrapper').first();
    await card.hover();
    await card.locator('.product-overlay a.add-to-cart').click();
    await expect(this.page.getByText('Added!', { exact: true })).toBeVisible();
  }
  async continueShopping(): Promise<void> { await this.page.getByRole('button', { name: 'Continue Shopping' }).click(); }
}
