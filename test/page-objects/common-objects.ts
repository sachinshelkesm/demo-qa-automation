import { LOCATORS } from "../helpers/locators";
import { Page } from "playwright";

// Updated to accept pageName and elementName
export const clickOnElement = async (page: Page, pageName: string, elementName: string) => {
    const locator = getLocator(pageName, elementName);
    console.log(`Trying to click: ${locator}`);
    if (!locator) {
        throw new Error(`Locator not found for element: ${elementName} on page: ${pageName}`);
    }
    await page.waitForSelector(locator, { timeout: 10000 }); // <-- Add this line
    const isVisible = await page.isVisible(locator);
    console.log(`Is element visible: ${isVisible}`);
    if (!isVisible) {
        throw new Error(`Element ${elementName} not visible on page: ${pageName}`);
    }
    await page.click(locator);
};
// Updated to handle nested LOCATORS
export const getLocator = (pageName: string, locatorName: string) => {
    console.log(`Fetching locator for: ${locatorName} on page: ${pageName}`);
    return LOCATORS[pageName]?.[locatorName];
};

export const isElementVisible = async (page: Page, pageName: string, fieldName: string) => {
    return page.isVisible(getLocator(pageName, fieldName));
};

export const inputText = async (
    page: Page,
    pageName: string,
    fieldName: string,
    inputValue: string
) => {
    const locator = getLocator(pageName, fieldName);
    await page.waitForSelector(locator, { timeout: 10000 });
    await page.click(locator);
    await page.type(locator, inputValue);
};