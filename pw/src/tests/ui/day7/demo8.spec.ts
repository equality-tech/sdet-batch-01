import { test, expect } from '@playwright/test'

test('login test1', async ({ page }) => {        
    await page.waitForTimeout(31000);
});

test('login test2', async ({ page }) => {
    test.setTimeout(40000);
    await page.waitForTimeout(31000);
});

test('login test3', async ({ page }) => {
    await page.waitForTimeout(31000);
});