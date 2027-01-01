import { test, expect } from '@playwright/test';
import { AlertsPage } from '../pages/AlertsPage';
import { EXPECTED_TEXT } from '../data/testData';

test.describe('F3 - JavaScript Alerts', () => {
  test('TC-F3-001 [R6] - Accepting JS Alert displays success message', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerAlertAndAccept();
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsAlertResult);
  });

  test('TC-F3-002 [R6] - Accepting JS Confirm displays Ok message', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerConfirmAnd('accept');
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsConfirmOkResult);
  });

  test('TC-F3-003 [R6] - Dismissing JS Confirm displays Cancel message', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerConfirmAnd('dismiss');
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsConfirmCancelResult);
  });

  test('TC-F3-004 [R7] - Accepting JS Prompt with text displays entered text', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerPromptAnd('accept', EXPECTED_TEXT.jsPromptInput);
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsPromptOkResult);
  });

  test('TC-F3-005 [R7] - Accepting empty JS Prompt displays empty result', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerPromptAnd('accept', '');
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsPromptEmptyResult);
  });

  test('TC-F3-006 [R7] - Dismissing JS Prompt displays null result', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerPromptAnd('dismiss');
    await expect(alertsPage.resultText).toHaveText(EXPECTED_TEXT.jsPromptCancelResult);
  });
});
