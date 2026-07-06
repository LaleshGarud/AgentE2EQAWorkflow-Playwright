// spec: specs/saucedemo-checkout-test-plan.md
// Tag: @negative @checkout

import { test, expect } from '@playwright/test';
import { login } from './fixtures';

test.describe('Checkout Validation - Empty Fields', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await login(page);
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();
  });

  test('Should show validation errors when required fields are empty', async ({ page }) => {
    // Leave firstName, lastName, postalCode empty and submit
    await page.locator('[data-test="firstName"]').fill('');
    await page.locator('[data-test="lastName"]').fill('');
    await page.locator('[data-test="postalCode"]').fill('');
    await page.locator('[data-test="continue"]').click();

    // Assert that an error message appears in the Saucedemo error container
    const err = page.locator('.error-message-container.error');
    await expect(err).toBeVisible();
    await expect(err).toHaveText(/Error: First Name is required/i);
  });
});
