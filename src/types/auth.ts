// NOTE: current admin auth in AppContext uses a hardcoded PIN + localStorage
// ('dj_admin_auth'). These types back src/api/auth.ts, prepared for when
// that is replaced by real Laravel (Sanctum) authentication.

export interface AdminUser {
  id: string;
  name: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: AdminUser;
}
