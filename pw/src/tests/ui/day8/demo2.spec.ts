import { test, expect } from "@playwright/test";

test.describe('two tests', () => {
  test('one', async ({ page }) => {
    // ...
  });

  test('two', async ({ page }) => {
    // ...
  });
});

test.describe('three tests', () => {    
    
  test('one', async ({ page }) => {
    // ...
  });

  test('two', async ({ page }) => {
    // ...
  });
  test('three', async ({ page }) => {
    // ...
  });

});