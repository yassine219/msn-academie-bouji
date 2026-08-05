const { chromium } = require('playwright');

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const baseUrl = 'http://localhost:3000';

  console.log('--- Submitting Contact Form and taking screenshot ---');
  
  try {
    await page.goto(`${baseUrl}/contact`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[name="fullName"]').fill('Test User');
    await page.locator('input[name="email"]').fill('test@test.com');
    await page.locator('input[name="phone"]').fill('12345678');
    await page.locator('select[name="subject"]').selectOption({ index: 1 });
    await page.locator('textarea[name="message"]').fill('Automated test message for screenshot.');
    
    await page.locator('button[type="submit"]').click();
    
    // Wait a bit for the banner to show up
    await page.waitForTimeout(2000);
    
    await page.screenshot({ path: 'contact_submit_result.png', fullPage: true });
    console.log('Screenshot saved to contact_submit_result.png');
    
    const html = await page.content();
    console.log('HTML content length:', html.length);
    
    // check for the success banner
    const hasSuccess = await page.locator('text=Message envoyé avec succès !').isVisible().catch(()=>false);
    console.log('Has success banner:', hasSuccess);

    // check what has role=alert
    const alerts = await page.locator('[role="alert"]').all();
    console.log('Found elements with role="alert":', alerts.length);
    for (let i = 0; i < alerts.length; i++) {
        console.log(`Alert ${i} text:`, await alerts[i].innerText());
        console.log(`Alert ${i} class:`, await alerts[i].getAttribute('class'));
    }
    
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    await browser.close();
  }
}

runTests();
