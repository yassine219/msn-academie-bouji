const { chromium } = require('playwright');

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    // Capture console messages from the browser
    recordHarPath: undefined,
  });
  
  const consoleErrors = [];
  const page = await context.newPage();
  
  // Capture all browser console messages
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`[console.error] ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    consoleErrors.push(`[pageerror] ${err.message}`);
  });
  page.on('requestfailed', (req) => {
    if (req.url().includes('localhost:3001')) {
      consoleErrors.push(`[request-failed] ${req.method()} ${req.url()} — ${req.failure()?.errorText}`);
    }
  });

  const baseUrl = 'http://localhost:3000';
  let allPassed = true;

  console.log('='.repeat(55));
  console.log('UI Verification: Next.js 16.2.12 + CORS fix check');
  console.log('='.repeat(55));

  // ─── 1. FORMATIONS: search ──────────────────────────────────
  try {
    console.log('\n[1] Testing /formations — search interaction...');
    await page.goto(`${baseUrl}/formations`);
    await page.waitForLoadState('networkidle');

    // Type in search box (id="formation-search", type="search")
    const searchInput = page.locator('input[id="formation-search"]');
    await searchInput.fill('web');
    await page.waitForTimeout(600); // debounce

    // Read result count label (aria-live paragraph)
    const resultText = await page.locator('[aria-live="polite"]').innerText();
    console.log(`    Search "web" → result label: "${resultText.trim()}"`);

    // Select a category from the native <select>
    await page.locator('select[id="formation-category"]').selectOption({ index: 1 });
    await page.waitForTimeout(800);
    const resultAfterCat = await page.locator('[aria-live="polite"]').innerText();
    console.log(`    After category filter → result label: "${resultAfterCat.trim()}"`);

    console.log('    ✔ Formations search/filter: PASSED');
  } catch (err) {
    console.error(`    ✘ Formations search/filter: FAILED — ${err.message}`);
    allPassed = false;
  }

  // ─── 2. ADMIN LOGIN (real credentials) ──────────────────────
  try {
    console.log('\n[2] Testing /admin/login — real credentials...');
    await page.goto(`${baseUrl}/admin/login`);
    await page.waitForLoadState('networkidle');

    const urlBefore = page.url();
    console.log(`    URL before login: ${urlBefore}`);

    await page.locator('input[type="email"]').fill('admin@msn-academie.tn');
    await page.locator('input[type="password"]').fill('Admin@123456');
    await page.locator('button[type="submit"]').click();

    // Wait for either redirect to dashboard OR an error message
    await page.waitForTimeout(2500);

    const urlAfter = page.url();
    console.log(`    URL after login:  ${urlAfter}`);

    if (urlAfter.includes('/admin/dashboard') || urlAfter.includes('/admin/') && !urlAfter.includes('login')) {
      console.log('    ✔ Admin login — redirected to dashboard: PASSED');
    } else {
      // Check if error message is visible (wrong credentials or CORS)
      const errorVisible = await page.locator('.bg-red-50, text=Erreur').isVisible().catch(() => false);
      if (errorVisible) {
        const errText = await page.locator('.bg-red-50, text=Erreur').innerText().catch(() => '(could not read)');
        console.error(`    ✘ Admin login: FAILED — still on login page, error shown: "${errText.trim()}"`);
      } else {
        console.error(`    ✘ Admin login: FAILED — still on login page (${urlAfter}), no error visible`);
      }
      allPassed = false;
    }
  } catch (err) {
    console.error(`    ✘ Admin login: FAILED — ${err.message}`);
    allPassed = false;
  }

  // ─── 3. CONTACT FORM submission ──────────────────────────────
  try {
    console.log('\n[3] Testing /contact — form submission...');
    await page.goto(`${baseUrl}/contact`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[name="fullName"]').fill('Test User');
    await page.locator('input[name="email"]').fill('test@test.com');
    await page.locator('input[name="phone"]').fill('12345678');
    await page.locator('select[name="subject"]').selectOption({ index: 1 });
    await page.locator('textarea[name="message"]').fill('Automated test message from Playwright verification script.');
    await page.locator('button[type="submit"]').click();

    // Wait for success or error banner
    await page.waitForTimeout(2000);

    const successVisible = await page.locator('text=Message envoyé avec succès !').isVisible().catch(() => false);
    // Ignore Next.js route announcer by looking specifically for our error banner styling
    const errorVisible = await page.locator('.bg-red-50, text=Erreur lors de').isVisible().catch(() => false);

    if (successVisible) {
      console.log('    ✔ Contact form — success banner shown: PASSED');
    } else if (errorVisible) {
      const errText = await page.locator('.bg-red-50').innerText().catch(() => '(could not read)');
      console.error(`    ✘ Contact form — error banner shown: "${errText.trim()}": FAILED`);
      allPassed = false;
    } else {
      // No banner at all after 2s — treat as inconclusive failure
      console.error('    ✘ Contact form — no success or error banner appeared after submission: FAILED');
      allPassed = false;
    }
  } catch (err) {
    console.error(`    ✘ Contact form: FAILED — ${err.message}`);
    allPassed = false;
  }

  // ─── CORS / Console error summary ────────────────────────────
  console.log('\n─── Browser Console Errors Captured ───');
  if (consoleErrors.length === 0) {
    console.log('    ✔ No CORS errors, no page errors, no failed requests.');
  } else {
    consoleErrors.forEach((e) => console.log('    ' + e));
  }

  // ─── Final result ─────────────────────────────────────────────
  console.log('\n' + '='.repeat(55));
  if (allPassed) {
    console.log('OVERALL RESULT: ✔ ALL CHECKS PASSED');
  } else {
    console.log('OVERALL RESULT: ✘ ONE OR MORE CHECKS FAILED');
  }
  console.log('='.repeat(55));

  await browser.close();
}

runTests().catch((e) => {
  console.error('Unhandled script error:', e);
  process.exit(1);
});
