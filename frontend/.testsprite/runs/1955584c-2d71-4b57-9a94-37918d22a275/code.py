import asyncio
import re
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",
                "--disable-dev-shm-usage",
                "--ipc=host",
                "--single-process"
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        # Wider default timeout to match the agent's DOM-stability budget;
        # auto-waiting Playwright APIs (expect, locator.wait_for) inherit this.
        context.set_default_timeout(15000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> navigate
        await page.goto("https://electronics-adapters-seems-guns.trycloudflare.com")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Navigate to the admin sign-in page by opening '/admin/login' on the site.
        await page.goto("https://electronics-adapters-seems-guns.trycloudflare.com/admin/login")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Scroll down to reveal the admin login form on the 'Admin - MSN Académie Bouji' page.
        await page.mouse.wheel(0, 300)
        
        # -> Enter the admin credentials into the login form and submit the form by pressing Enter (use the email and password fields visible on the page).
        # admin@exemple.com email field
        elem = page.locator('[id="email"]')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("admin@msn-academie.tn")
        
        # -> Enter the admin credentials into the login form and submit the form by pressing Enter (use the email and password fields visible on the page).
        # •••••••• password field
        elem = page.locator('[id="password"]')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("Admin@123456")
        
        # --> Assertions to verify final state
        
        # --> The admin dashboard loads successfully with the sidebar visible
        # Assert: Expected URL to contain '/admin/dashboard' indicating the admin dashboard loaded.
        await expect(page).to_have_url(re.compile("/admin/dashboard"), timeout=15000), "Expected URL to contain '/admin/dashboard' indicating the admin dashboard loaded."
        
        # --> The categories management page loads showing a list of categories
        # Assert: Expected the URL to contain '/admin/categories' indicating the categories management page had loaded.
        await expect(page).to_have_url(re.compile("/admin/categories"), timeout=15000), "Expected the URL to contain '/admin/categories' indicating the categories management page had loaded."
        # Assert: The formations management page loads showing a table or list of formations
        assert False, "Expected: The formations management page loads showing a table or list of formations (could not be verified on the page)"
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    