import { test, expect } from "@playwright/test";


test.beforeAll(async () => {
    console.log("thois is befeore all globalllllllllllllllll");
});

test.beforeEach(async () => {
    console.log("thois is befeore each globalllllllllllllllll");
});

test.describe('two tests', () => {

    test.beforeAll(async () => {
        console.log("launch app");
    });

    test.afterAll(async () => {
        console.log("quit browser");
    });

    test.beforeEach(async ({ page }) => {
        console.log("login....!");
    });

    test.afterEach(async ({ page }) => {
        console.log("logout....!");
    });

    test('product checkout tc', async ({ page }) => {
        console.log("do a product checkout");
    });

    test('product cancel checkout tc', async ({ page }) => {
        console.log("cancel a product checkout");
    });

});

test('setting up dat', async ({ page }) => {
    console.log("detting up data");
});