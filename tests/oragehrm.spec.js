const { test, expect } = require('@playwright/test');

test('OrangeHRM Login and Admin', async ({ page }) => {

  // Open Login Page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  // Wait for Dashboard
  await expect(page).toHaveURL(/dashboard/);

  // Open Admin module
  await page.getByRole('link', { name: 'Admin' }).click();

  // Verify Admin page
  await expect(page).toHaveURL(/admin/);

});