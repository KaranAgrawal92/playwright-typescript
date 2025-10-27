export interface User {
  username: string;
  password: string;
  email: string;
}

export class TestData {
  static readonly USERS = {
    VALID_USER: {
      username: 'testuser',
      password: 'testpass123',
      email: 'test@example.com'
    } as User,
    INVALID_USER: {
      username: 'invalid',
      password: 'wrong',
      email: 'invalid@test.com'
    } as User
  };

  static readonly URLS = {
    HOME: '/',
    LOGIN: '/login',
    DASHBOARD: '/dashboard'
  };

  static readonly TIMEOUTS = {
    SHORT: 3000,
    MEDIUM: 5000,
    LONG: 10000
  };
}