// spec: specs/saucedemo-checkout-test-plan.md
// Tag: @e2e

import { test, expect } from '@playwright/test';
import { login, addItemToCart } from './fixtures';

test.describe('Finish Order Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await login(page);
    await addItemToCart(page, 0);
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Alice');
    await page.locator('[data-test="lastName"]').fill('Smith');
    await page.locator('[data-test="postalCode"]').fill('94107');
    await page.locator('[data-test="continue"]').click();
  });

  test('Finish shows complete header and Back Home navigates to inventory with empty cart', async ({ page }) => {
    // Click finish
    await page.locator('[data-test="finish"]').click();

    // Assert complete header
    await expect(page.locator('.complete-header')).toBeVisible();

    // Click Back Home
    await page.locator('button[data-test="back-to-products"], .btn_primary').click();

    // Should be on inventory page
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Cart should be empty (no badge)
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
