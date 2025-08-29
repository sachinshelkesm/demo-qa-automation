import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import {
  chromium,
  firefox,
  webkit,
  ChromiumBrowser,
  FirefoxBrowser,
  WebKitBrowser,
  LaunchOptions,
  Page,
} from "playwright";

import { ITestCaseHookParameter } from "@cucumber/cucumber";
import { takeScreenshot } from "../helpers/common-utils";
import { IAppWorld } from "./app-world";

require("dotenv").config();

const StatusMessage = {
  [Status.AMBIGUOUS]: "AMBIGUOUS",
  [Status.FAILED]: "FAILED",
  [Status.PASSED]: "PASSED",
  [Status.PENDING]: "PENDING",
  [Status.SKIPPED]: "SKIPPED",
  [Status.UNDEFINED]: "UNDEFINED",
  [Status.UNKNOWN]: "UNKNOWN",
};

const localServer = process.env.BASE_URL || "https://www.saucedemo.com/v1/";

declare global {
  namespace NodeJS {
    interface Global {
      browser: ChromiumBrowser | FirefoxBrowser | WebKitBrowser;
    }
  }
}

setDefaultTimeout(60 * 2000);

const browserOptions: LaunchOptions = {
  slowMo: 0,
  headless: process.env.PLAYWRIGHT_MODE === "headless",
  devtools: false,
  args: [
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
  ],
  firefoxUserPrefs: {
    "media.navigator.streams.fake": true,
    "media.navigator.permission.disabled": true,
  },
};

BeforeAll(async () => {
  try {
    switch (process.env.PLAYWRIGHT_BROWSER) {
      case "firefox":
        global.browser = await firefox.launch(browserOptions);
        break;
      case "webkit":
        global.browser = await webkit.launch(browserOptions);
        break;
      default:
        global.browser = await chromium.launch(browserOptions);
    }
  } catch (error) {
    throw error;
  }
});

Before(async function (
  this: IAppWorld,
  { gherkinDocument }: ITestCaseHookParameter
) {
  try {
    if (process.env.VIDEO_ENABLED) {
      this.context = await global.browser.newContext({
        recordVideo: {
          dir: `test/videos/${gherkinDocument.feature?.name}/`,
        },
      });
    } else {
      this.context = await global.browser.newContext();
    }

    if (!this.context) {
      throw new Error("Browser context is undefined.");
    }

    this.page = await this.context.newPage();
    if (!this.page) {
      throw new Error("Page object is undefined.");
    }

    await this.page.goto(localServer);
  } catch (error) {
    throw error;
  }
});

After(async function (
  this: IAppWorld,
  { result, pickle, gherkinDocument }: ITestCaseHookParameter
) {
  try {
    if (result) {
      await this.attach(
        `Status: ${
          result?.status ? StatusMessage[result.status] : StatusMessage[0]
        }. Duration:${result.duration?.seconds}s`
      );

      if (result.status !== Status.PASSED) {
        const image = `${pickle.name}`
          ? await takeScreenshot(this.page as Page, `${pickle.name}`)
          : await takeScreenshot(
              this.page as Page,
              `${gherkinDocument.feature?.name}`
            );
        if (image) await this.attach(image, "image/png");
      }
    }

    if (this.page) {
      await this.page.close();
    }

    if (this.context) {
      await this.context.close();
    }
  } catch (error) {
    // Error is silently ignored
  }
});

AfterAll(async () => {
  if (global.browser) {
    await global.browser.close();
  }
});