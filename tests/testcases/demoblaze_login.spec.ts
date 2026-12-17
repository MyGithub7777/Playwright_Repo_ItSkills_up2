import { test, expect } from '@playwright/test';

test("Login to DemoBlaze", async ({ page }) => {
  
    await page.goto("https://www.demoblaze.com/");

    await page.click("#login2");
    await page.locator("#loginusername").fill("testuser");
    await page.locator("#loginpassword").fill("testpassword");
    await page.click("button[onclick='logIn()']");  


});