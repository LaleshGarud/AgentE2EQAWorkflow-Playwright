import { Page } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';

export async function gotoApp(page: Page) {
  await page.goto(BASE_URL);
}

export async function login(page: Page, username = 'standard_user', password = 'secret_sauce') {
  await gotoApp(page);
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
}

export async function addItemToCart(page: Page, itemIndex = 0) {
  const items = await page.locator('.inventory_item');
  const count = await items.count();
  if (count === 0) throw new Error('No inventory items found');
  const addButton = await items.nth(itemIndex).locator('button[id^="add-to-cart"], button');
  if (!(await addButton.count())) {
    throw new Error('Add to cart button not found for item ' + itemIndex);
  }
  await addButton.click();
}

export async function openCart(page: Page) {
  await page.click('.shopping_cart_link');
}
