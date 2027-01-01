import { test, expect } from '@playwright/test';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';
import { DynamicContentPage } from '../pages/DynamicContentPage';
import { EXPECTED_TEXT } from '../data/testData';

test.describe('F2 - Dynamic Content and Loading', () => {
  test('TC-F2-001 [R4] - Dynamic Loading 1 reveals hidden Hello World element', async ({ page }) => {
    const loadingPage = new DynamicLoadingPage(page);
    await loadingPage.gotoExample(1);

    await expect(loadingPage.finishText).toBeHidden();
    await loadingPage.clickStart();

    await expect(loadingPage.loadingIndicator).toBeHidden({ timeout: 15000 });
    await expect(loadingPage.finishText).toBeVisible();
    await expect(loadingPage.finishText).toHaveText(EXPECTED_TEXT.dynamicHello);
  });

  test('TC-F2-002 [R4] - Dynamic Loading 2 renders Hello World element after load', async ({ page }) => {
    const loadingPage = new DynamicLoadingPage(page);
    await loadingPage.gotoExample(2);

    await expect(loadingPage.finishText).toHaveCount(0);
    await loadingPage.clickStart();

    await expect(loadingPage.loadingIndicator).toBeHidden({ timeout: 15000 });
    await expect(loadingPage.finishText).toBeVisible();
    await expect(loadingPage.finishText).toHaveText(EXPECTED_TEXT.dynamicHello);
  });

  test('TC-F2-009 [R12] - Dynamic Content static mode keeps rows 1 and 2 identical on reload', async ({ page }) => {
    const contentPage = new DynamicContentPage(page);
    await contentPage.gotoStatic();

    await expect(contentPage.rows).toHaveCount(3);
    const initialTexts = await contentPage.getRowTexts();
    const initialSrcs = await contentPage.getRowImageSrcs();

    for (let i = 0; i < 3; i++) {
      expect(initialTexts[i].length).toBeGreaterThan(0);
      expect(initialSrcs[i]).toBeTruthy();
    }

    await page.reload();
    await expect(contentPage.rows).toHaveCount(3);
    const reloadedTexts = await contentPage.getRowTexts();
    const reloadedSrcs = await contentPage.getRowImageSrcs();

    expect(reloadedTexts[0]).toBe(initialTexts[0]);
    expect(reloadedTexts[1]).toBe(initialTexts[1]);
    expect(reloadedSrcs[0]).toBe(initialSrcs[0]);
    expect(reloadedSrcs[1]).toBe(initialSrcs[1]);
  });
});
