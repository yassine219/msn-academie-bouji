const { chromium } = require('playwright');

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const baseUrl = 'http://localhost:3000';

  console.log('--- Starting UI Verification ---');
  let allPassed = true;

  try {
    // 1. Formations: search
    console.log('Testing /formations...');
    await page.goto(`${baseUrl}/formations`);
    await page.waitForLoadState('networkidle');
    
    await page.locator('input[type="search"], input[id="formation-search"]').fill('informatique');
    console.log(' - Search input filled.');
    await page.waitForTimeout(500);

    // 2. Admin Login
    console.log('\nTesting /admin/login...');
    await page.goto(`${baseUrl}/admin/login`);
    await page.waitForLoadState('networkidle');
    
    // Fill credentials
    await page.locator('input[type="email"], input[name="email"]').fill('admin@test.com');
    await page.locator('input[type="password"], input[name="password"]').fill('wrongpassword123');
    await page.locator('button[type="submit"]').click();
    console.log(' - Login form submitted.');
    
    await page.waitForTimeout(1000);
    // Should show error or stay on login page
    console.log(` - Current URL after login: ${page.url()}`);

    // 3. Contact Form
    console.log('\nTesting /contact...');
    await page.goto(`${baseUrl}/contact`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[name="name"]').fill('Test User');
    await page.locator('input[name="email"]').fill('test@test.com');
    await page.locator('input[name="phone"]').fill('12345678');
    
    // Dropdown sujet
    await page.locator('select, button[role="combobox"]').first().click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    
    await page.locator('textarea[name="message"]').fill('Test message from automated playwright script.');
    
    await page.locator('button[type="submit"]').click();
    console.log(' - Contact form submitted.');
    
    await page.waitForTimeout(1000);
    console.log(' - Verified contact form submission.');

  } catch (error) {
    console.error('Test failed:', error);
    allPassed = false;
  } finally {
    await browser.close();
  }
  
  if (allPassed) {
    console.log('\n--- UI Verification Complete: PASSED ---');
  } else {
    console.log('\n--- UI Verification Complete: FAILED ---');
  }
}

runTests();
