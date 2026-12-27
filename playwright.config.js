// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const Config= {
  testDir: './tests',
  reporter :"html",
  
  timeout:30000, //Global Test Timeout means, the test wants to complete the execution within that time period. Else it will fails

  expect:{
    timeout:5000  //Global Waiting only for Assertions
  },
  use:{
    browserName :'chromium',
    // browserName :'webkit'
    // browserName :'webkit'
    use: {
    actionTimeout: 10 * 1000, //Global Action Timeout for Every Actions like Click(), Fill(), Check()
    navigationTimeout: 30 * 1000, 
  },
    headless:!!process.env.CI,,

  launchOptions:{
  slowMo:500},
  }
};
export default defineConfig({
  reporter: [['html', { open: 'always' }]],
  
});
module.exports =Config
