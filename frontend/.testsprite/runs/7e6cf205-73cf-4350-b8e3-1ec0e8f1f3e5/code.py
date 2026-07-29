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
        
        # -> Open the admin login page (navigate to the site’s /admin/login URL).
        await page.goto("https://electronics-adapters-seems-guns.trycloudflare.com/admin/login")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Scroll the admin login page to reveal and check for the 'Email' and 'Password' fields and the login/submit button.
        await page.mouse.wheel(0, 300)
        
        # -> Fill 'Adresse email' with admin@msn-academie.tn and 'Mot de passe' with Admin@123456, then locate the 'Se connecter' button on the page.
        # admin@exemple.com email field
        elem = page.locator('[id="email"]')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("admin@msn-academie.tn")
        
        # -> Fill 'Adresse email' with admin@msn-academie.tn and 'Mot de passe' with Admin@123456, then locate the 'Se connecter' button on the page.
        # •••••••• password field
        elem = page.locator('[id="password"]')
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("Admin@123456")
        
        # -> Click the 'Se connecter' button to submit the admin login form.
        # Se connecter button
        elem = page.get_by_role('button', name='Se connecter', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> The admin login form is displayed
        # Assert: Expected the URL to contain /admin/login.
        await expect(page).to_have_url(re.compile("/admin/login"), timeout=15000), "Expected the URL to contain /admin/login."
        await page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/div[1]/input").nth(0).scroll_into_view_if_needed()
        # Assert: Expected the admin email input to be visible.
        await expect(page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/div[1]/input").nth(0)).to_be_visible(timeout=15000), "Expected the admin email input to be visible."
        await page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/div[2]/input").nth(0).scroll_into_view_if_needed()
        # Assert: Expected the admin password input to be visible.
        await expect(page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/div[2]/input").nth(0)).to_be_visible(timeout=15000), "Expected the admin password input to be visible."
        await page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/button").nth(0).scroll_into_view_if_needed()
        # Assert: Expected the admin submit button to be visible.
        await expect(page.locator("xpath=/html/body/div[2]/main/div/div/div[2]/form/button").nth(0)).to_be_visible(timeout=15000), "Expected the admin submit button to be visible."
        
        # --> The browser redirects to /admin/dashboard and displays the admin overview
        # Assert: Expected the browser to navigate to /admin/dashboard.
        await expect(page).to_have_url(re.compile("/admin/dashboard"), timeout=15000), "Expected the browser to navigate to /admin/dashboard."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    