import { Locator, Page, expect } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
    await this.acceptConsentIfPresent();
  }

  async acceptConsentIfPresent(): Promise<void> {
    const consentCandidates = [
      this.page.getByRole('button', { name: /^Consent$/i }),
      this.page.getByRole('button', { name: /Accept all|Agree|I agree/i }),
    ];

    for (const consent of consentCandidates) {
      if (await consent.first().isVisible().catch(() => false)) {
        await consent.first().click({ timeout: 5_000 }).catch(() => undefined);
        await this.page.waitForTimeout(200);
        break;
      }
    }
  }

  async expectUrlContains(text: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(text));
  }

  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }
}
