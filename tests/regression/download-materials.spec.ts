import { test, expect } from '@playwright/test';

test('download materials workflow', { tag: ['@regression'] }, async ({ page }) => {
  // Increase timeouts for login process
  test.slow();
  page.setDefaultTimeout(60000);
  
  // Navigate to the website
  await page.goto('https://study-test.byupathway.edu/');
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  
  // Click the Sign In button and wait for login form
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForLoadState('domcontentloaded');

  // Wait for and fill username
  const usernameInput = page.locator('#input28')
  await expect(usernameInput).toBeVisible({ timeout: 10000 });
  await usernameInput.fill('devtest3@churchofjesuschrist.org');
  
  // Click Next and wait for password field
  await page.getByRole('button', { name: /siguiente|next/i }).click();
  await page.waitForLoadState('domcontentloaded');
  
  // Wait for and fill password
  const passwordInput = page.locator('#input60');
  await expect(passwordInput).toBeVisible({ timeout: 10000 });
  await passwordInput.fill('byupathway');
  
  // Click Verify and wait for home page
  await page.getByRole('button', { name: /verificar|verify/i }).click();
  
  // Wait for the page to fully load after login
  await page.waitForLoadState('domcontentloaded');
  //await page.waitForLoadState('networkidle');
  
  // Wait for Add Materials link
  await expect(page.getByText('Download Study Materials')).toBeVisible({ timeout: 30000 });
  
  const isDialogVisible = await page.locator('.button-bar h4');
  if (await isDialogVisible.isVisible()) {
    const yesButton = page.getByRole('button', { name: /yes|sí/i });
    await yesButton.click();
    //await page.waitForLoadState('networkidle');
  }

  const addMaterialsLink = page.getByRole('link', { name: 'Add Materials' });
  await expect(addMaterialsLink).toBeVisible({ timeout: 10000 });
  
  // Click Add Materials and wait for materials page
  await addMaterialsLink.click();
  //await page.waitForLoadState('networkidle');
  
  // Verify we're on the materials page
  await expect(page.getByText('Select Materials to Download')).toBeVisible({ timeout: 10000 });
  await expect(page.url()).toBe('https://study-test.byupathway.edu/epubs');
});