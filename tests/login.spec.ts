import { test, expect } from '../src/fixtures/BaseTest';
import { TestData } from '../src/utils/TestData';
import { Logger } from '../src/utils/Logger';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    Logger.info('Navigating to login page');
    await page.goto('/login');
  });

  test('should login with valid credentials', async ({ loginPage, page }) => {
    Logger.info('Testing valid login');
    
    const user = TestData.USERS.VALID_USER;
    await loginPage.login(user.username, user.password);
    
    // Expect to be redirected to dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    Logger.info('Valid login test completed successfully');
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    Logger.info('Testing invalid login');
    
    const user = TestData.USERS.INVALID_USER;
    await loginPage.login(user.username, user.password);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
    Logger.info('Invalid login test completed successfully');
  });

  test('should display login form elements', async ({ loginPage }) => {
    Logger.info('Testing login form visibility');
    
    const isLoginButtonVisible = await loginPage.isLoginButtonVisible();
    expect(isLoginButtonVisible).toBe(true);
    Logger.info('Login form visibility test completed successfully');
  });
});