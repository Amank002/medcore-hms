import { apiRequest } from "./api";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface AuthUser {
  id: string | number;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: AuthUser;
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
}

export const authService = {
  // LOGIN
  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>("/auth/login/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // REGISTER
  register: (payload: RegisterPayload) =>
    apiRequest<AuthResponse>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // GET PROFILE
  getProfile: (accessToken: string) =>
    apiRequest<AuthUser>("/auth/profile/", {
      method: "GET",
      token: accessToken,
    }),

  // UPDATE PROFILE
  updateProfile: (payload: UpdateProfilePayload, accessToken: string) =>
    apiRequest<AuthUser>("/auth/profile/", {
      method: "PATCH",
      token: accessToken,
      body: JSON.stringify(payload),
    }),

  // LOGOUT
  logout: (accessToken: string, refreshToken: string) =>
    apiRequest<{ detail: string }>("/auth/logout/", {
      method: "POST",
      token: accessToken,
      body: JSON.stringify({
        refresh: refreshToken,
      }),
    }),
};
