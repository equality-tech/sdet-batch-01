import { test, expect } from "@playwright/test";


test('one', async ({ page }) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/#data-testid-demo');
    await page.getByTestId('myTestBtn').click();
    await page.getByRole('textbox', { name: 'User Name' }).click();
    await expect(page.locator('#getby-locators')).toContainText('This section demonstrates various Playwright getBy* locators.');

});

