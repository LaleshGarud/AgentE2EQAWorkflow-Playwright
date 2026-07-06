// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect, Page } from '@playwright/test';
import { login, addItemToCart } from './fixtures';

test.describe('Checkout Happy Path', () => {
  test('@smoke @checkout Happy path - full checkout flow', async ({ page }) => {
    // Navigate + login
    await page.goto('https://www.saucedemo.com');
    await login(page);

    // Add first item to cart
    await addItemToCart(page, 0);

    // Open cart and start checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('button[data-test="checkout"]').click();

    // Fill checkout info
    await page.locator('[data-test="firstName"]').fill('Alice');
    await page.locator('[data-test="lastName"]').fill('Smith');
    await page.locator('[data-test="postalCode"]').fill('94107');
    await page.locator('[data-test="continue"]').click();

    // Overview assertions: subtotal, tax, total present
    await expect(page.locator('.summary_subtotal_label, [data-test="subtotal-label"]').first()).toBeVisible();
    await expect(page.locator('.summary_tax_label, [data-test="tax-label"]').first()).toBeVisible();
    await expect(page.locator('.summary_total_label, [data-test="total-label"]').first()).toBeVisible();

    // Finish and assert complete and cart empty
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-header')).toHaveText(/Thank you|THANK YOU/i);

    // Cart badge should be absent or zero
    const badge = page.locator('.shopping_cart_badge');
    if (await badge.count()) {
      await expect(badge).toHaveText('0');
    } else {
      await expect(page.locator('.shopping_cart_link')).toBeVisible();
    }
  });
});
