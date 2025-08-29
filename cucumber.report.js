const reporter = require('cucumber-html-reporter');
require('dotenv').config(); // Load environment variables from .env

const options = {
  theme: 'hierarchy',
  jsonFile: 'test/reports/report.json',
  output: 'test/reports/demo_report.html',
  screenshotsDirectory: 'test/reports/failedTest-screenshots/',
  storeScreenshots: true,
  scenarioTimestamp: true,
  reportSuiteAsScenarios: false,
  launchReport: true,
  metadata: {
    "Project Name": "Demo QA Automation",
    "Browser": process.env.PLAYWRIGHT_BROWSER ,
    "Headless Mode": process.env.PLAYWRIGHT_MODE,
    "Environment": process.env.ENVIRONMENT,
    "Base URL": process.env.BASE_URL,
    "Execution Date": new Date().toLocaleString(),
    "Execution Duration": (() => {
      const startTime = new Date();
      const endTime = new Date();
      return `${(endTime - startTime) / 1000} seconds`;
    })(),
  },
  brandTitle: 'Demo QA Automation Report',
};

reporter.generate(options);