const { test, expect } = require('@playwright/test');

test('Search User in OrangeHRM', async ({ page }) => {

  // Open Login Page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  // Verify Dashboard
  await expect(page).toHaveURL(/dashboard/);

  // Open Admin
  await page.getByRole('link', { name: 'Admin' }).click();

  // Verify Admin Page
  await expect(page).toHaveURL(/admin/);

  // Wait for page to load
  await page.waitForTimeout(2000);

  // Search Username
  await page.locator('.oxd-input').nth(1).fill('testuser123');

  // Click Search
  await page.getByRole('button', { name: 'Search' }).click();

  // Wait for search results
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Verify User Exists
  await expect(page.locator('.oxd-table-body')).toContainText('testuser123');

});