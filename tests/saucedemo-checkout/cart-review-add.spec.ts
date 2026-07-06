// spec: specs/saucedemo-checkout-test-plan.md
// Tag: @cart

import { test, expect } from '@playwright/test';
import { login, addItemToCart } from './fixtures';

test.describe('Cart Review - Add Item', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await login(page);
  });

  test('Add item to cart and verify cart contents and badge count', async ({ page }) => {
    // Add an item
    await addItemToCart(page, 0);

    // Verify cart badge shows 1
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).toHaveText(/1/);

    // Open cart and verify item present
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Verify cart item has title and price
    const item = page.locator('.cart_item').first();
    await expect(item.locator('.inventory_item_name')).toBeVisible();
    await expect(item.locator('.inventory_item_price')).toBeVisible();
  });
});
