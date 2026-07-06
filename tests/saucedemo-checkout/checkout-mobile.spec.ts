// spec: specs/saucedemo-checkout-test-plan.md
// Tag: @mobile

import { test, expect } from '@playwright/test';
import { login, addItemToCart } from './fixtures';

// Mobile viewport run of happy path

test.describe('Mobile Checkout Happy Path', () => {
  // Skip when running in non-headless or non-mobile CI if desired
  // test.skip(process.env.CI === undefined, 'Local mobile smoke only');

  test('Mobile happy path - login, add, checkout, finish', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('https://www.saucedemo.com');
    await login(page);
    await addItemToCart(page, 0);
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Alice');
    await page.locator('[data-test="lastName"]').fill('Smith');
    await page.locator('[data-test="postalCode"]').fill('94107');
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('.summary_subtotal_label')).toBeVisible();
    await expect(page.locator('.summary_tax_label')).toBeVisible();
    await expect(page.locator('.summary_total_label')).toBeVisible();

    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-header')).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
