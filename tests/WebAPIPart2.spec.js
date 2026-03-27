const { test, expect } = require('@playwright/test');

let webContext;

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").type("Iamking@000");
    await page.locator("[value='Login']").click();

    await page.waitForLoadState('networkidle');

    // Save storage state
    await context.storageState({ path: 'state.json' });

    // Create new context with saved session
    webContext = await browser.newContext({ storageState: 'state.json' });
});


test('Client App login', async () => {

    const productName = 'Zara Coat 4';

    // Use the authenticated context to create a new page
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator(".card-body");

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {

            // Add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    // Optional validation (good practice)
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();

    const isProductVisible = await page.locator("h3:has-text('" + productName + "')").isVisible();
    expect(isProductVisible).toBeTruthy();
});