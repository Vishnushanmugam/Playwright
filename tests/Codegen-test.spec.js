// Created this code using "npx playwright codegen"
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('OMEN Transcend 14-in Gaming');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByRole('link', { name: 'Apply the filter HP to narrow' }).click();
  await page.getByRole('link', { name: 'Apply the filter 32 GB to' }).click();
  await page.getByRole('link', { name: 'Apply the filter 1 TB & above' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'OMEN Transcend 14-in Gaming' }).click();
  const page1 = await page1Promise;
  await page1.goto('https://www.amazon.in/OMEN-Transcend-display-platform-dedicated/dp/B0D7QRKHYQ/ref=sr_1_4?crid=21FBSHOW0948P&dib=eyJ2IjoiMSJ9.qW4ITTVJQ0-fSwM794cPLlEOU9epoZvNfQS56gnuXhvGjHj071QN20LucGBJIEps.1mg6Yv8UZyfCi_N0EcC733yI_l-_tMXpTtSulY_mRtc&dib_tag=se&keywords=laptop&qid=1798201775&refinements=p_123%3A308445%2Cp_n_g-1003119721111%3A27399073031%2Cp_n_pattern_browse-bin%3A8609969031&rnid=1464442031&sprefix=laptop%2Caps%2C323&sr=8-4&th=1');
  await expect(page1.getByRole('heading', { name: 'OMEN Transcend 14-in Gaming Laptop, 2.8K OLED display, 32GB RAM, 1TB SSD, Intel' }).locator('#productTitle')).toBeVisible();
  await page1.getByRole('button', { name: 'OMEN Transcend 14-in Gaming' }).click();
  await page1.getByRole('button', { name: 'Close' }).press('Escape');
  await expect(page1.locator('#FREE_DELIVERY')).toContainText('Free Delivery');
});