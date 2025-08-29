import { BeforeStep, Given } from '@cucumber/cucumber';
import { Page } from 'playwright';


import { IAppWorld } from '../setup/app-world';
import { sleep } from '../helpers/common-utils';
import { USERS_DATA } from '../helpers/user-data';
import { loginPage } from '../page-objects';

let page: Page;

BeforeStep(async function (this: IAppWorld) {
  page = this.page as Page;
});


Given('{string} is logged into Application', async function (this: IAppWorld, userName: string) {
  const { username, password } = USERS_DATA.STANDARD_USER;
  console.log(`Logging in user: ${username}`);
  if (!page) {
    throw new Error('Page object is not initialized.');
  }
  await loginPage.loginToApplication(this.page!, username, password);
  await sleep(100);
});