import path from 'path';

export const TEST_FILES = {
  sampleTxt: path.resolve(__dirname, '../fixtures/sample.txt'),
  oneByteTxt: path.resolve(__dirname, '../fixtures/one-byte.txt'),
  emptyTxt: path.resolve(__dirname, '../fixtures/empty.txt'),
};

export const EXPECTED_TEXT = {
  uploadHeading: 'File Uploaded!',
  dynamicHello: 'Hello World!',
  jsAlertResult: 'You successfully clicked an alert',
  jsConfirmOkResult: 'You clicked: Ok',
  jsConfirmCancelResult: 'You clicked: Cancel',
  jsPromptInput: 'PlaywrightTest',
  jsPromptOkResult: 'You entered: PlaywrightTest',
  jsPromptEmptyResult: 'You entered:',
  jsPromptCancelResult: 'You entered: null',
};
