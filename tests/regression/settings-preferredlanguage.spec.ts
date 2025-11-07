import { test, expect } from '@playwright/test';


test('Navigate to Settings page and verify preferred language is English', { tag: ['@regression', '@smoke'] }, async ({ page }) => {
  // Azure Devops - TEST CASE 647103

  // Navigate to the website
  await page.goto('https://study-test.byupathway.edu/');

  // Click the More Options button
  await page.getByRole('button', { name: 'More Options' }).click();

  // Click the Settings option in the menu
  await page.getByRole('link', { name: ' Settings' }).click();

  // Verify we're on the settings page
  await expect(page.getByText('My Settings')).toBeVisible();
  await expect(page.url()).toBe('https://study-test.byupathway.edu/settings');

  // Verify preferred language is 'English'
  const languageDropdown = page.locator('#language')
  await expect(languageDropdown).toHaveValue('en');
});


test('Navigate to Settings page and set preferred language as Spanish', { tag: ['@regression'] }, async ({ page }) => {
  // Azure Devops - TEST CASE 647103

  // Navigate to the website
  await page.goto('https://study-test.byupathway.edu/');

  // Click the More Options button
  await page.getByRole('button', { name: 'More Options' }).click();

  // Click the Settings option in the menu
  await page.getByRole('link', { name: ' Settings' }).click();

  // Verify we're on the settings page
  await expect(page.getByText('My Settings')).toBeVisible();
  await expect(page.url()).toBe('https://study-test.byupathway.edu/settings');

  // Select 'Español' from Language dropdown
  const languageDropdown = page.locator('#language')
  await languageDropdown.selectOption('Español');
  await expect(languageDropdown).toHaveValue('es');
});
