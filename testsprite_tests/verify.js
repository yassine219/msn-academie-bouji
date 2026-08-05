const { chromium } = require('playwright');

async function runTests() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    const baseUrl = 'http://localhost:3000';

    console.log('--- Starting UI Verification ---');

    // 1. Formations: search and filter
    console.log('Testing /formations...');
    await page.goto(`${baseUrl}/formations`);
    await page.waitForLoadState('networkidle');
    
    // Type in search box
    const searchInput = await page.$('input[type="text"]');
    if (searchInput) {
      await searchInput.fill('informatique');
      console.log(' - Search input filled.');
    } else {
      console.log(' - WARNING: Search input not found, skipping search test.');
    }

    // Click category filter
    const categoryButton = await page.$('button:has-text("Informatique")');
    if (categoryButton) {
      await categoryButton.click();
      console.log(' - Category filter clicked.');
    } else {
      console.log(' - WARNING: Category button not found.');
    }
    
    await page.waitForTimeout(1000); // Wait for list to update

    // 2. Admin Login
    console.log('\nTesting /admin/login...');
    await page.goto(`${baseUrl}/admin/login`);
    await page.waitForLoadState('networkidle');
    
    const emailInput = await page.$('input[name="email"], input[type="email"]');
    const passwordInput = await page.$('input[name="password"], input[type="password"]');
    const submitButton = await page.$('button[type="submit"]');

    if (emailInput && passwordInput && submitButton) {
      await emailInput.fill('admin@test.com');
      await passwordInput.fill('wrongpassword123');
      await submitButton.click();
      await page.waitForTimeout(1500);
      
      const url = page.url();
      console.log(` - Form submitted. Current URL: ${url}`);
    } else {
      console.log(' - WARNING: Login form elements not found.');
    }

    // 3. Contact Form
    console.log('\nTesting /contact...');
    await page.goto(`${baseUrl}/contact`);
    await page.waitForLoadState('networkidle');

    const nameInput = await page.$('input[name="name"], input[placeholder*="Nom"]');
    const emailContact = await page.$('input[name="email"], input[placeholder*="Email"]');
    const messageInput = await page.$('textarea[name="message"], textarea');
    const submitContact = await page.$('button[type="submit"]');

    if (nameInput && emailContact && messageInput && submitContact) {
      await nameInput.fill('Test User');
      await emailContact.fill('test@test.com');
      await messageInput.fill('Test message from automated playwright script.');
      await submitContact.click();
      await page.waitForTimeout(1500);
      console.log(' - Contact form submitted.');
    } else {
      console.log(' - WARNING: Contact form elements not found.');
    }

    console.log('\n--- UI Verification Complete ---');
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

runTests();
