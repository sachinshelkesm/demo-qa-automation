require('dotenv').config();

// @babel/regoter only analyze the code related to playwright/cucumber test
// since our custom global namesapce is not evaluated, we created these variables again
global.window = {};
window.DEMO_ENV = {
  // AUTH_DOMAIN: process.env.AUTH_DOMAIN,
  // API_DOMAIN: process.env.API_DOMAIN,
  // AEAPI_DOMAIN: process.env.AEAPI_DOMAIN,
  // OAUTH_SECRET: process.env.OAUTH_SECRET,
  // OAUTH_CLIENT_ID: process.env.OAUTH_CLIENT_ID,
  BASE_URL: process.env.BASE_URL,
  //ENVIRONMENT: process.env.ENVIRONMENT,
};

//require('@babel/register')({ extensions: ['.js', '.ts'] });
