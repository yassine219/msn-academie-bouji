const { chromium } = require('playwright');

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const baseUrl = 'http://localhost:3000';
  const outDir = 'C:\\Users\\yassi\\.gemini\\antigravity\\brain\\2bc706d9-598d-41fd-ac3c-d8934868c5d3\\scratch';

  await page.goto(`${baseUrl}/formations`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: outDir + '\\formations.png', fullPage: true });

  await page.goto(`${baseUrl}/admin/login`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: outDir + '\\admin_login.png', fullPage: true });

  await page.goto(`${baseUrl}/contact`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: outDir + '\\contact.png', fullPage: true });

  await browser.close();
  console.log('Screenshots saved.');
}
runTests();
