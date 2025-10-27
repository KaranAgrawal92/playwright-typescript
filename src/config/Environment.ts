export interface EnvironmentConfig {
  baseUrl: string;
  timeout: number;
  headless: boolean;
  browser: string;
}

export class Environment {
  private static config: EnvironmentConfig;

  static initialize(): void {
    const env = process.env.NODE_ENV || 'development';
    
    switch (env) {
      case 'production':
        this.config = {
          baseUrl: 'https://prod.example.com',
          timeout: 10000,
          headless: true,
          browser: 'chromium'
        };
        break;
      case 'staging':
        this.config = {
          baseUrl: 'https://staging.example.com',
          timeout: 8000,
          headless: true,
          browser: 'chromium'
        };
        break;
      default:
        this.config = {
          baseUrl: 'https://dev.example.com',
          timeout: 5000,
          headless: false,
          browser: 'chromium'
        };
    }
  }

  static getConfig(): EnvironmentConfig {
    if (!this.config) {
      this.initialize();
    }
    return this.config;
  }
}