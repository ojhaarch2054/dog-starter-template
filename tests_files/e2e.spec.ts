import { test, expect } from '@playwright/test';

//dog image loaded on page load
test('dog image is displayed when page is loaded', async ({ page }) => {
  const responsePromise = page.waitForResponse('**/api/dogs/random');
  await page.goto('http://localhost:3000');
  const response = await responsePromise;

  //make sure the response is successful
  expect(response.status()).toBe(200);

  const image = page.locator('img');
  const src = await image.getAttribute('src');

  expect(src).toBeTruthy();
  expect(src?.startsWith('https://')).toBeTruthy();
});

//dog image loaded on btn click
test('dog image is displayed when button is clicked', async ({ page }) => {
  await page.goto('http://localhost:3000');

  //wait for the initial dog image to load
  await page.waitForResponse('**/api/dogs/random');

  //capture the response for when the btn is clicked
  const responsePromise = page.waitForResponse('**/api/dogs/random');
  await page.locator('button', { hasText: /get another dog/i }).click();
  const response = await responsePromise;

  //make sure the res is successful
  expect(response.status()).toBe(200);

  const image = page.locator('img');
  const src = await image.getAttribute('src');

  expect(src).toBeTruthy();
  expect(src?.startsWith('https://')).toBeTruthy();
});

//error displayed when API fails
test('error message is displayed when API call fails', async ({ page }) => {
  await page.route('**/api/dogs/random', (route) => route.abort());
  await page.goto('http://localhost:3000');

  const errorElement = page.locator('text=/error/i');
  await expect(errorElement).toBeVisible();
});