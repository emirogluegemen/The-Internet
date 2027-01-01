import { Page, Locator } from '@playwright/test';

export class AlertsPage {
  readonly page: Page;
  readonly jsAlertButton: Locator;
  readonly jsConfirmButton: Locator;
  readonly jsPromptButton: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.jsAlertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.jsConfirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.jsPromptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
    this.resultText = page.locator('#result');
  }

  async goto() {
    await this.page.goto('/javascript_alerts');
  }

  async triggerAlertAndAccept() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.jsAlertButton.click();
  }

  async triggerConfirmAnd(action: 'accept' | 'dismiss') {
    this.page.once('dialog', async (dialog) => {
      if (action === 'accept') {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
    await this.jsConfirmButton.click();
  }

  async triggerPromptAnd(action: 'accept' | 'dismiss', inputText = '') {
    this.page.once('dialog', async (dialog) => {
      if (action === 'accept') {
        await dialog.accept(inputText);
      } else {
        await dialog.dismiss();
      }
    });
    await this.jsPromptButton.click();
  }
}
