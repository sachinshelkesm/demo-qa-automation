import { Page } from 'playwright';

/**
   * get the reference of the element and gives you ability to select any attribute of that element
   * - throws an error if element is not found
   * @param {page} page - page object
   * @param {selector} selector - ask yourself, which element and give a selector for it
   * @param {callbacck} callback - ask yourself, what to get from that element and
   * pass that logic to callback
   * @example
   * getBy('link[rel=preload]', el => el.href);
   */
export async function getBy(
  page: Page,
  selector: string,
  callback: (els: SVGElement | HTMLElement) => any,
): Promise<any> {
  return page.$eval(selector, callback);
}

/**
   * find all the the element for the given selector as an array
   * and gives you ability to run some method on that array
   * this method does not throw an error
   * @param {page} page - page object
   * @param {selector} selector - ask yourself, which element and give a selector for it
   * @param {callbacck} callback - ask yourself, what to get from that element[] and
   * pass that logic to callback
   * @example
   * findAllBy('div', (divs, min) => divs.length >= min);
   */
export async function findAllBy(
  page: Page,
  selector: string,
  callback: (els: (SVGElement | HTMLElement)[]) => any,
): Promise<any> {
  return page.$$eval(selector, callback);
}

/**
   * @param {page} page - page object
   * @param {selector} selector - element for which you wnt the grab the inner text
   * @returns text for text content for the give selector
   */

export async function getText(
  page: Page,
  selector: string,
): Promise<string> {
  return getBy(page, selector, (e) => e.textContent);
}

/**
   * @param {page} page - page object
   * @param {selector} selector - element for which you find the total count
   * @returns selectors elements count
   */
export async function getElementsCount(
  page: Page,
  selector: string,
): Promise<number> {
  return findAllBy(page, selector, (els) => els.length);
}

/**
   * checks if the given element has the given className
   * @param {page} page - page object
   * @param {selector} selector - element selector
   * @param {selector} className - className to be found on element
   * @returns boolean
   */
export async function hasClass(
  page: Page,
  selector: string,
  className: string,
): Promise<boolean> {
  await page.waitForSelector(selector);
  return page.$eval(
    selector,
    (el, classNm) => el.classList.contains(classNm),
    className,
  );
}

/**
   * @param {page} page - page object
   * @param {selector} selector - element for which you wnt to grab the css value
   * @param {cssProperty} cssProperty - css property whose value you want to get
   * @returns css value for the desired property for the given selector
   */
export async function getCssValue(
  page: Page,
  selector: string,
  cssProperty: string,
): Promise<string> {
  const element = await page.waitForSelector(selector, { state: 'attached' });
  return element.evaluate(
    (el, property) => window.getComputedStyle(el).getPropertyValue(property), cssProperty,
  );
}

/**
   * checks if the given element has disabled attribute
   * @param {page} page - page object
   * @param {selector} selector
   * @returns boolean
   */
export async function isDisabled(
  page: Page,
  selector: string,
): Promise<boolean | null> {
  return getBy(page, selector, (e) => (
    e.hasAttribute('disabled') || e.classList.contains('Mui-disabled')));
}

export async function isChecked(
  page: Page,
  selector: string,
): Promise<boolean | null> {
  return getBy(page, selector, (e) => (
    e.hasAttribute('checked') || e.classList.contains('Mui-checked')));
}
/**
   * returns attribute value for the given selector
   * @param {page} page - page object
   * @param {selector} selector
   * @param {requiredAttribute} attribute name whose value you want to get
   * @returns boolean
   */
export async function getSelectorAttribute(
  page: Page,
  selector: string,
  requiredAttribute: string,
): Promise<string | null> {
  return page.$eval(
    selector,
    (el, attribute) => el.getAttribute(attribute),
    requiredAttribute,
  );
}

/**
   * checks if the given column is visible or not
   * @param {page} page - page object
   * @param {selector} selector
   * @returns boolean
   */
export async function isColumnVisible(
  page: Page,
  selector: string,
): Promise<boolean> {
  return page.isVisible(selector);
}

/**
   * get the Height property for an element (scrollHeight,clientHeight,scrollTop)
   * @param {page} page - page object
   * @param {selector} selector
   * @returns number
   */

export async function getScrollProperty(
  page: Page,
  selector: string,
  heightProperty: string,
): Promise<number> {
  const className = await getBy(page, selector, (el) => el.getAttribute('class'));
  let actualHeight: number = 0;
  if (heightProperty.toUpperCase() === 'SCROLLHEIGHT') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].scrollHeight, className,
    );
  } else if (heightProperty.toUpperCase() === 'CLIENTHEIGHT') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].clientHeight, className,
    );
  } else if (heightProperty.toUpperCase() === 'SCROLLTOP') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].scrollTop, className,
    );
  } else if (heightProperty.toUpperCase() === 'SCROLLWIDTH') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].scrollWidth, className,
    );
  } else if (heightProperty.toUpperCase() === 'CLIENTWIDTH') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].clientWidth, className,
    );
  } else if (heightProperty.toUpperCase() === 'SCROLLLEFT') {
    actualHeight = await page.evaluate(
      (txtClassName) => document.getElementsByClassName(txtClassName)[0].scrollLeft, className,
    );
  }
  return actualHeight;
}

/**
   * Scroll the bar for any element to top or bottom
   * - throws an error if element is not found
   * @param {page} page - page object
   * @param {selector} selector - ask yourself, which element and give a selector for it
   * @param {position}  - top or bottom
   * @example
   * getBy(page, '.classname', 'TOP');
   */
export const scrollToPosition = async (page: Page, selector: string, position: string) => {
  const className: string = await getBy(page, selector, (el) => el.getAttribute('class'));
  if (position.toUpperCase() === 'TOP') {
    await page.evaluate(
      (txtClassName) => { document.getElementsByClassName(txtClassName)[0].scrollTop = 0; },
      className,
    );
  } else if (position.toUpperCase() === 'BOTTOM') {
    await page.evaluate((txtClassName) => {
      document.getElementsByClassName(
        txtClassName,
      )[0].scrollTo(
        0, document.getElementsByClassName(txtClassName)[0].scrollHeight,
      );
    }, className);
  } else if (position.toUpperCase() === 'LEFT') {
    await page.evaluate(
      (txtClassName) => { document.getElementsByClassName(txtClassName)[0].scrollLeft = 0; },
      className,
    );
  } else if (position.toUpperCase() === 'RIGHT') {
    await page.evaluate((txtClassName) => {
      document.getElementsByClassName(
        txtClassName,
      )[0].scrollTo(
        document.getElementsByClassName(txtClassName)[0].scrollWidth, 0,
      );
    }, className);
  }
};

/**
   * Mouse hover on element
   * - throws an error if element is not found
   * @param {page} page - page object
   * @param {locator} selector - ask yourself, which element and give a selector for it
   * @example
   * mouseHover(page, '.classname');
   */
export const mouseHover = async (page: Page, locator: string) => {
  await page.isVisible(locator);
  const className: string = await getBy(page, locator, (el) => el.getAttribute('class'));
  const xPos = await page.evaluate(
    (selector) => document.getElementsByClassName(selector)[0].getBoundingClientRect().x,
    className,
  );
  const yPos = await page.evaluate(
    (selector) => document.getElementsByClassName(selector)[0].getBoundingClientRect().y,
    className,
  );
  await page.mouse.move(xPos, yPos, { steps: 100 });
  await page.locator(locator).hover();
};

export const getBoundingClientRect = async (page: Page, locator:string): Promise<number> => {
  const xPos = await page.evaluate(
    (selector) => document.querySelector(selector)!.getBoundingClientRect().x,
    locator,
  );
  return parseInt(xPos.toString(), 10);
};
