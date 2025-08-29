import { BeforeStep, Given, Then, When } from "@cucumber/cucumber";
import { Page } from "playwright";
import * as commons from "../page-objects/common-objects";
import { IAppWorld } from "../setup/app-world";
import dotenv from "dotenv";

dotenv.config();

process.env;

let page: Page;

BeforeStep(async function (this: IAppWorld) {
  page = this.page as Page;
});

When('User clicks on {string} button on {string}', async function (buttonName: string, pageName: string) {
  await commons.clickOnElement(page, pageName, buttonName);
});