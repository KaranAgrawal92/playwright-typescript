import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should load a simple page', async ({ page }) => {
    // Navigate to a simple data URL instead of external site
    await page.goto('data:text/html,<html><body><h1>Hello Playwright</h1></body></html>');
    
    // Check that the page loaded correctly
    await expect(page.locator('h1')).toHaveText('Hello Playwright');
  });

  test('should interact with basic form elements', async ({ page }) => {
    // Create a simple form page
    const htmlContent = `
      <html>
        <body>
          <form id="testForm">
            <input type="text" id="username" name="username" />
            <input type="password" id="password" name="password" />
            <button type="submit" id="submitBtn">Submit</button>
          </form>
        </body>
      </html>
    `;
    
    await page.goto(`data:text/html,${encodeURIComponent(htmlContent)}`);
    
    // Fill form fields
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'testpass');
    
    // Verify form values
    await expect(page.locator('#username')).toHaveValue('testuser');
    await expect(page.locator('#password')).toHaveValue('testpass');
    
    // Check button visibility
    await expect(page.locator('#submitBtn')).toBeVisible();
  });

  test('should take screenshot', async ({ page }) => {
    await page.goto('data:text/html,<html><body><h1 style="color: blue;">Screenshot Test</h1></body></html>');
    
    // Take screenshot
    await page.screenshot({ path: 'test-results/example-screenshot.png' });
    
    await expect(page.locator('h1')).toHaveText('Screenshot Test');
  });
});