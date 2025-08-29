import { Page } from "playwright";
import { LOCATORS } from "../helpers/locators";

export async function loginToApplication(
  page: Page,
  username: string,
  password: string
): Promise<void> {
  if (!page) {
    throw new Error("Page object is undefined in loginToApplication.");
  }
  await page.fill(LOCATORS.loginPage.UserName, username);
  await page.fill(LOCATORS.loginPage.Password, password);
  await page.click(LOCATORS.loginPage.Login);
}