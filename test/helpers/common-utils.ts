import { DataTable } from '@cucumber/cucumber';
import { Page } from 'playwright';

const folderPath: string = 'test/reports/failedTest-screenshots';

export async function takeScreenshot(page: Page, fileName: string) {
  const image = await page.screenshot({
    path: `${folderPath}/${fileName}.png`,
  });
  return image;
}


export const sleep = (ts: number): Promise<void> => new Promise((resolve) => {
  setTimeout(() => {
    resolve();
  }, ts);
});