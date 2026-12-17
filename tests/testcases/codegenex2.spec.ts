import { test, expect } from '@playwright/test';

test('parabank codegen ex2', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/register.htm');

  await page.locator('[id="customer.firstName"]').fill('harry');
  await page.locator('[id="customer.lastName"]').fill('potter');
  await page.locator('[id="customer.address.street"]').fill('xyz ');
  await page.locator('[id="customer.address.city"]').fill('pune');
  await page.locator('[id="customer.address.state"]').fill('maharashtra');
  await page.locator('[id="customer.address.zipCode"]').fill('411411');
  await page.locator('[id="customer.phoneNumber"]').fill('54634647');
  await page.locator('[id="customer.ssn"]').fill('45475');
  await page.locator('[id="customer.username"]').click();
  await page.locator('[id="customer.username"]').fill('shgdjhg');
  await page.locator('[id="customer.password"]').fill('sadhjgsjgsa');
  await page.locator('#repeatedPassword').fill('sajhfgaskgsgh');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.locator('[id="repeatedPassword.errors"]')).toContainText('Passwords did not match.');
});