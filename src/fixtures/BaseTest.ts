import { test as baseTest, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Logger } from '../utils/Logger';

type TestFixtures = {
  loginPage: LoginPage;
};

export const test = baseTest.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    Logger.info('Creating LoginPage fixture');
    const loginPage = new LoginPage(page);
    await use(loginPage);
    Logger.info('LoginPage fixture cleanup');
  },
});

export { expect } from '@playwright/test';