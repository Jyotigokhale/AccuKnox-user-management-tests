const { test, expect } = require('@playwright/test');

test('Add User in OrangeHRM', async ({ page }) => {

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

  // Click Add
  await page.getByRole('button', { name: 'Add' }).click();

  // User Role
  await page.locator('.oxd-select-text').first().click();
  await page.getByRole('option', { name: 'Admin' }).click();

  // Employee Name
  await page.getByPlaceholder('Type for hints...').fill('Paul');
  await page.waitForTimeout(2000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  // Status
  await page.locator('.oxd-select-text').nth(1).click();
  await page.getByRole('option', { name: 'Enabled' }).click();

  // Username
  await page.locator('input').nth(2).fill('testuser123');

  // Password
  await page.locator('input[type="password"]').first().fill('Test@12345');
  await page.locator('input[type="password"]').nth(1).fill('Test@12345');

  // Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Wait for save
  await page.waitForTimeout(3000);

  // Verify user page opens
  await expect(page).toHaveURL(/admin/);
});