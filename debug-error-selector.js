const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.click('.shopping_cart_link');
  await page.click('button[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', '');
  await page.fill('[data-test="lastName"]', '');
  await page.fill('[data-test="postalCode"]', '');
  await page.click('[data-test="continue"]');
  const errorHtml = await page.evaluate(() => {
    const error = document.querySelector('.error-message-container');
    const errorText = error ? error.textContent.trim() : null;
    const allErrors = Array.from(document.querySelectorAll('h3, .error-message-container, .error, .error-message')).map(e => ({ selector: e.tagName + (e.id ? '#' + e.id : '') + (e.className ? '.' + e.className.replace(/\s+/g, '.') : ''), text: e.textContent.trim()}));
    return {errorText, allErrors};
  });
  console.log(JSON.stringify(errorHtml, null, 2));
  await browser.close();
})();