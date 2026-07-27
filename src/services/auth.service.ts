import * as authApi from '../api/auth';

// Thin wrapper around src/api/auth.ts. Components must go through this
// service layer rather than importing src/api directly.
export const authService = {
  login: authApi.login,
  logout: authApi.logout,
  getCurrentUser: authApi.getCurrentUser,
};
