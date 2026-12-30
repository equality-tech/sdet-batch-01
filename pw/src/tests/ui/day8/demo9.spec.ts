import { test, expect } from "@playwright/test";


test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/");

    await page.waitForTimeout(1000);

    //await page.locator("#testidBtn").screenshot({path: "scr1.png"});
    //await page.locator("#getby-locators").screenshot({path: "scr2.png"});
    //await page.screenshot({path: "scr3.png"});
    //await page.screenshot({path: "scr4.png", fullPage: true});

    //await page.screenshot({path: "scr5.png", mask: [page.locator("#passwordInput")], maskColor: "#1900ff"});

    //await page.screenshot({path: "scr5.png", mask: [page.locator("#passwordInput")], maskColor: "#1900ff",type: "png"});

    //await page.getByRole("button", {name:"Show Alert"}).scrollIntoViewIfNeeded();

    // Position the mouse and scroll with the mouse wheel
    //await page.getByTestId('scrolling-container').hover();
    //await page.mouse.wheel(0, 10);

    // Alternatively, programmatically scroll a specific element
    //await page.getByTestId('scrolling-container').evaluate(e => e.scrollTop += 100);

    await page.waitForTimeout(1000);

});