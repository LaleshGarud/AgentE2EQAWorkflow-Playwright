// spec: specs/saucedemo-checkout-test-plan.md
// Tag: @overview

import { test, expect } from '@playwright/test';
import { login, addItemToCart } from './fixtures';

test.describe('Overview Summary', () => {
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

  test('Verify items listed and numeric subtotal/tax/total formats', async ({ page }) => {
    // Items listed on overview
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Subtotal / tax / total presence and numeric format
    const subtotalText = await page.locator('.summary_subtotal_label').textContent();
    const taxText = await page.locator('.summary_tax_label').textContent();
    const totalText = await page.locator('.summary_total_label').textContent();

    expect(subtotalText).toMatch(/\$?\d+(\.\d{2})?/);
    expect(taxText).toMatch(/\$?\d+(\.\d{2})?/);
    expect(totalText).toMatch(/\$?\d+(\.\d{2})?/);
  });
});
