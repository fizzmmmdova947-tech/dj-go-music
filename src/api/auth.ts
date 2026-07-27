import { apiClient } from './client';
import { ApiItemResponse, AdminUser, LoginCredentials, AuthResponse } from '../types';

// NOTE: current admin auth in AppContext uses a hardcoded PIN + localStorage
// ('dj_admin_auth'). These endpoints are prepared for when that is replaced
// by real Laravel (Sanctum) authentication — not wired up to the UI yet.

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
  return data;
};

export const logout = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};

export const getCurrentUser = async (): Promise<AdminUser> => {
  const { data } = await apiClient.get<ApiItemResponse<AdminUser>>('/auth/me');
  return data.data;
};
