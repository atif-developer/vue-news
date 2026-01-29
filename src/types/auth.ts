export type UserRole = "journalist" | "reader";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  confirm_password: string; // backend expects snake_case
  role: UserRole;
}

export interface AuthResponse {
  user: AuthUser;
  access_token: string;
}

export interface ApiError {
  message?: string;
  status?: number;
}
 