# Playwright TypeScript Automation Framework

A comprehensive automation testing framework built with Playwright and TypeScript, following industry best practices and design patterns.

## Features

- 🎭 **Playwright Integration**: Latest Playwright test runner with TypeScript support
- 📄 **Page Object Model**: Organized and maintainable page classes
- 🔧 **Base Page Class**: Reusable common functionality
- 🧪 **Test Fixtures**: Dependency injection for page objects
- 📊 **Logging System**: Comprehensive logging with different levels
- 🗃️ **Test Data Management**: Centralized test data configuration
- 🌍 **Multi-Environment Support**: Easy environment switching
- 🌐 **Cross-Browser Testing**: Chrome, Firefox, Safari, and mobile browsers
- 📈 **Rich Reporting**: HTML, JSON, and JUnit reports
- 📸 **Screenshots & Videos**: Automatic capture on test failures
- 🔄 **CI/CD Ready**: Configured for continuous integration

## Project Structure

```
playwright-typescript/
├── src/
│   ├── base/
│   │   └── BasePage.ts          # Base page class with common methods
│   ├── pages/
│   │   └── LoginPage.ts         # Example page object
│   ├── utils/
│   │   ├── Logger.ts            # Logging utility
│   │   └── TestData.ts          # Test data management
│   ├── fixtures/
│   │   └── BaseTest.ts          # Test fixtures setup
│   └── config/
│       └── Environment.ts       # Environment configuration
├── tests/
│   ├── example.spec.ts          # Example tests
│   └── login.spec.ts            # Login functionality tests
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

## Prerequisites

- Node.js (version 16 or higher)
- PowerShell execution policy set to RemoteSigned (Windows)

## Setup Instructions

### 1. Fix PowerShell Execution Policy (Windows Only)

If you encounter the npm script execution error, run this command in PowerShell as Administrator:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npm run install:browsers
```

## Running Tests

### Basic Test Execution

```bash
# Run all tests in headless mode
npm test

# Run tests with browser UI visible
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests with Playwright UI mode
npm run test:ui
```

### View Test Reports

```bash
# Open HTML report
npm run report
```

## Framework Components

### Base Page Class

The `BasePage` class provides common functionality:
- Element waiting and interaction methods
- Screenshot capture
- Navigation utilities
- Error handling

### Page Object Model

Example page class structure:

```typescript
export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  
  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
  }
  
  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
  }
}
```

### Test Fixtures

Dependency injection for page objects:

```typescript
export const test = baseTest.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});
```

### Environment Configuration

Multi-environment support with different configurations:

```typescript
const config = Environment.getConfig();
// Returns different configs for dev/staging/production
```

## Configuration

### Playwright Configuration

The `playwright.config.ts` file includes:
- Cross-browser testing setup
- Test execution settings
- Reporter configurations
- Screenshot and video settings

### TypeScript Configuration

The `tsconfig.json` includes:
- Path mapping for clean imports
- Strict type checking
- ES2020 target with DOM support

## Best Practices Implemented

1. **Page Object Model**: Separates page logic from test logic
2. **DRY Principle**: Reusable base classes and utilities
3. **Type Safety**: Full TypeScript support with strict typing
4. **Logging**: Comprehensive logging for debugging
5. **Test Organization**: Logical test grouping and fixtures
6. **Environment Management**: Easy environment switching
7. **Error Handling**: Robust error handling and reporting

## Extending the Framework

### Adding New Pages

1. Create a new page class extending `BasePage`
2. Define locators and methods
3. Add to test fixtures if needed

### Adding New Tests

1. Create spec files in the `tests/` directory
2. Import required fixtures and utilities
3. Follow the existing test patterns

### Custom Utilities

Add new utilities in the `src/utils/` directory following the established patterns.

## Troubleshooting

### Common Issues

1. **PowerShell Script Execution**: Ensure execution policy is set correctly
2. **Browser Installation**: Run `npm run install:browsers` if browsers are missing
3. **TypeScript Errors**: Check `tsconfig.json` configuration
4. **Test Failures**: Check logs and screenshots in test results

### Debug Mode

Use debug mode for step-by-step test execution:

```bash
npm run test:debug
```

## Contributing

1. Follow the established code structure
2. Add appropriate logging
3. Include tests for new functionality
4. Update documentation as needed

## License

MIT License - See LICENSE file for details
Advanced Automation framework for Playwright and Typescript
