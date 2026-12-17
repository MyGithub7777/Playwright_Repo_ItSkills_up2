import { test, expect } from '@playwright/test';

test('verify registration with valid details', async ({ page }) => {
  const username = `testuserdjjdsgsdg`;
  const password = 'TestUser@123';

  await page.goto('https://parabank.parasoft.com/parabank/register.htm');

  await page.locator('[id="customer.firstName"]').fill('Test');
  await page.locator('[id="customer.lastName"]').fill('User');
  await page.locator('[id="customer.address.street"]').fill('123 Test Street');
  await page.locator('[id="customer.address.city"]').fill('Los Angeles');
  await page.locator('[id="customer.address.state"]').fill('California');
  await page.locator('[id="customer.address.zipCode"]').fill('90001');
  await page.locator('[id="customer.phoneNumber"]').fill('2025550123');
  await page.locator('[id="customer.ssn"]').fill('123456789');
  await page.locator('[id="customer.username"]').fill(username);
  await page.locator('[id="customer.password"]').fill(password);
  await page.locator('#repeatedPassword').fill(password);
  await page.getByRole('button', { name: 'Register', exact: true }).click();

  await expect(page.getByRole('heading', { name: `Welcome ${username}`, exact: true })).toBeVisible();
  await expect(page.getByText('Your account was created successfully. You are now logged in.', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log Out', exact: true })).toBeVisible();
});
