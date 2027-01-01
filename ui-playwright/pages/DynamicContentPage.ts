import { Page, Locator } from '@playwright/test';

export class DynamicContentPage {
  readonly page: Page;
  readonly rows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.rows = page.locator('#content .large-centered > .row');  }

  async gotoStatic() {
    await this.page.goto('/dynamic_content?with_content=static');
  }

  async getRowTexts(): Promise<string[]> {
    const texts: string[] = [];
    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      texts.push((await this.rows.nth(i).innerText()).trim());
    }
    return texts;
  }

  async getRowImageSrcs(): Promise<(string | null)[]> {
    const srcs: (string | null)[] = [];
    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      srcs.push(await this.rows.nth(i).locator('img').getAttribute('src'));
    }
    return srcs;
  }
}
