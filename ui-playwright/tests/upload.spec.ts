import { test, expect } from '@playwright/test';
import { UploadPage } from '../pages/UploadPage';
import { TEST_FILES, EXPECTED_TEXT } from '../data/testData';

test.describe('F1 - File Upload', () => {
  test('TC-F1-001 [R2] - Valid 1 KB .txt file upload succeeds', async ({ page }) => {
    const uploadPage = new UploadPage(page);
    await uploadPage.goto();
    await uploadPage.uploadFile(TEST_FILES.sampleTxt);

    await expect(uploadPage.heading).toHaveText(EXPECTED_TEXT.uploadHeading);
    await expect(uploadPage.uploadedFiles).toHaveText('sample.txt');
  });

  test('TC-F1-004 [R2] - 1-byte boundary file upload succeeds', async ({ page }) => {
    const uploadPage = new UploadPage(page);
    await uploadPage.goto();
    await uploadPage.uploadFile(TEST_FILES.oneByteTxt);

    await expect(uploadPage.heading).toHaveText(EXPECTED_TEXT.uploadHeading);
    await expect(uploadPage.uploadedFiles).toHaveText('one-byte.txt');
  });

  test('TC-F1-010 [R11] - Uploading same .txt file twice sequentially succeeds', async ({ page }) => {
    const uploadPage = new UploadPage(page);

    await uploadPage.goto();
    await uploadPage.uploadFile(TEST_FILES.sampleTxt);
    await expect(uploadPage.heading).toHaveText(EXPECTED_TEXT.uploadHeading);
    await expect(uploadPage.uploadedFiles).toHaveText('sample.txt');

    await uploadPage.goto();
    await uploadPage.uploadFile(TEST_FILES.sampleTxt);
    await expect(uploadPage.heading).toHaveText(EXPECTED_TEXT.uploadHeading);
    await expect(uploadPage.uploadedFiles).toHaveText('sample.txt');
  });
});
